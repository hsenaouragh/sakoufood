import { useRef } from 'react'
import { gsap, useGSAP, ANIMATION_TOKENS } from '../../animations/gsapConfig'

const CLIP_INITIAL = {
  up: 'inset(14% 0% 0% 0%)',
  down: 'inset(0% 0% 14% 0%)',
  left: 'inset(0% 14% 0% 0%)',
  right: 'inset(0% 0% 0% 14%)',
  inset: 'inset(6% 6% 6% 6%)',
}

/**
 * ScrollReveal
 * Subtle GSAP + ScrollTrigger entrance reveal using GPU-friendly transforms and opacity.
 * Automatically disables motion when prefers-reduced-motion is enabled and clears inline
 * transform properties on completion so CSS hover states remain unaffected.
 */
export const ScrollReveal = ({
  children,
  className = '',
  as = 'div',
  y = ANIMATION_TOKENS.distance.base,
  x = 0,
  scale = 1,
  opacity = 0,
  clip = false,
  clipDirection = 'up',
  duration = ANIMATION_TOKENS.duration.base,
  delay = 0,
  ease = ANIMATION_TOKENS.ease.default,
  start = ANIMATION_TOKENS.scrollTrigger.start,
  once = true,
  immediate = false,
  disabled = false,
  clearProps = true,
  ...props
}) => {
  const elementRef = useRef(null)
  const Tag = as

  useGSAP(
    () => {
      const el = elementRef.current
      if (!el || disabled) return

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

        if (clip) {
          fromVars.clipPath = CLIP_INITIAL[clipDirection] || CLIP_INITIAL.up
        }

        const toVars = {
          opacity: 1,
          y: 0,
          x: 0,
          duration,
          delay,
          ease,
          onComplete: () => {
            if (clearProps) {
              gsap.set(el, { clearProps: clip ? 'transform,opacity,clipPath' : 'transform,opacity' })
            }
          },
        }

        if (scale !== 1) {
          toVars.scale = 1
        }

        if (clip) {
          toVars.clipPath = 'inset(0% 0% 0% 0%)'
        }

        if (!immediate) {
          toVars.scrollTrigger = {
            trigger: el,
            start,
            once,
          }
        }

        gsap.fromTo(el, fromVars, toVars)
      })

      return () => mm.revert()
    },
    {
      scope: elementRef,
      dependencies: [
        y,
        x,
        scale,
        opacity,
        clip,
        clipDirection,
        duration,
        delay,
        ease,
        start,
        once,
        immediate,
        disabled,
        clearProps,
      ],
    }
  )

  return (
    <Tag ref={elementRef} className={className} {...props}>
      {children}
    </Tag>
  )
}

export default ScrollReveal
