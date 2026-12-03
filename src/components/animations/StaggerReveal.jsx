import { useRef } from 'react'
import { gsap, useGSAP, ANIMATION_TOKENS } from '../../animations/gsapConfig'

/**
 * StaggerReveal
 * Animates a group of child elements with a single ScrollTrigger and subtle stagger.
 * Clears inline transforms on completion so child hover transitions behave cleanly.
 */
export const StaggerReveal = ({
  children,
  className = '',
  as = 'div',
  selector = '> *',
  y = ANIMATION_TOKENS.distance.base,
  x = 0,
  scale = 1,
  opacity = 0,
  duration = 0.8,
  stagger = ANIMATION_TOKENS.stagger.base,
  delay = 0,
  ease = ANIMATION_TOKENS.ease.default,
  start = 'top 85%',
  once = true,
  disabled = false,
  clearProps = true,
  ...props
}) => {
  const containerRef = useRef(null)
  const Tag = as

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container || disabled) return

      const targets =
        selector === '> *'
          ? Array.from(container.children)
          : Array.from(container.querySelectorAll(selector))

      if (!targets.length) return

      const mm = gsap.matchMedia()

      mm.add(ANIMATION_TOKENS.breakpoints.motionAllowed, () => {
        const fromVars = {
          opacity,
          y,
          x,
        }

        if (scale !== 1) {
          fromVars.scale = scale
        }

        const toVars = {
          opacity: 1,
          y: 0,
          x: 0,
          duration,
          delay,
          stagger,
          ease,
          scrollTrigger: {
            trigger: container,
            start,
            once,
          },
          onComplete: () => {
            if (clearProps) {
              gsap.set(targets, { clearProps: 'transform,opacity' })
            }
          },
        }

        if (scale !== 1) {
          toVars.scale = 1
        }

        gsap.fromTo(targets, fromVars, toVars)
      })

      return () => mm.revert()
    },
    {
      scope: containerRef,
      dependencies: [
        selector,
        y,
        x,
        scale,
        opacity,
        duration,
        stagger,
        delay,
        ease,
        start,
        once,
        disabled,
        clearProps,
      ],
    }
  )

  return (
    <Tag ref={containerRef} className={className} {...props}>
      {children}
    </Tag>
  )
}

export default StaggerReveal
