import { useRef } from 'react'
import { gsap, useGSAP, ANIMATION_TOKENS, refreshScrollTrigger } from '../../animations/gsapConfig'

/**
 * ParallaxImage
 * Applies subtle scroll-scrubbed vertical parallax inside an overflow-hidden frame.
 * Wraps media in an inner transform layer so CSS hover effects on child <img> remain intact.
 * Automatically disabled on mobile screens (< 768px) and when prefers-reduced-motion is set.
 */
export const ParallaxImage = ({
  children,
  src,
  alt = '',
  loading = 'lazy',
  className = '',
  innerClassName = '',
  imgClassName = '',
  yPercent = 10,
  scale = 1.12,
  scrub = 0.6,
  start = 'top bottom',
  end = 'bottom top',
  disableOnMobile = true,
  disabled = false,
  ...props
}) => {
  const containerRef = useRef(null)
  const layerRef = useRef(null)

  useGSAP(
    () => {
      const container = containerRef.current
      const layer = layerRef.current
      if (!container || !layer || disabled) return

      const mm = gsap.matchMedia()
      const query = disableOnMobile
        ? `${ANIMATION_TOKENS.breakpoints.motionAllowed} and ${ANIMATION_TOKENS.breakpoints.desktop}`
        : ANIMATION_TOKENS.breakpoints.motionAllowed

      mm.add(query, () => {
        gsap.fromTo(
          layer,
          {
            yPercent: -yPercent,
            scale,
          },
          {
            yPercent,
            scale,
            ease: ANIMATION_TOKENS.ease.none,
            scrollTrigger: {
              trigger: container,
              start,
              end,
              scrub,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      return () => mm.revert()
    },
    {
      scope: containerRef,
      dependencies: [yPercent, scale, scrub, start, end, disableOnMobile, disabled],
    }
  )

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`} {...props}>
      <div ref={layerRef} className={`h-full w-full ${innerClassName}`}>
        {children || (
          <img
            src={src}
            alt={alt}
            loading={loading}
            onLoad={refreshScrollTrigger}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
        )}
      </div>
    </div>
  )
}

export default ParallaxImage
