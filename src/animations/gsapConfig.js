import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

/**
 * Shared Sakou Food motion tokens tuned for a restrained, premium seafood brand feel.
 */
export const ANIMATION_TOKENS = {
  duration: {
    fast: 0.5,
    base: 0.85,
    slow: 1.05,
  },
  ease: {
    default: 'power3.out',
    smooth: 'power2.out',
    subtle: 'power2.inOut',
    none: 'none',
  },
  distance: {
    sm: 18,
    base: 26,
    lg: 34,
  },
  stagger: {
    tight: 0.08,
    base: 0.12,
    relaxed: 0.16,
  },
  scrollTrigger: {
    start: 'top 86%',
    end: 'bottom 15%',
    once: true,
  },
  breakpoints: {
    desktop: '(min-width: 768px)',
    mobile: '(max-width: 767px)',
    motionAllowed: '(prefers-reduced-motion: no-preference)',
    reducedMotion: '(prefers-reduced-motion: reduce)',
  },
}

/**
 * Returns true when the user prefers reduced motion.
 */
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia(ANIMATION_TOKENS.breakpoints.reducedMotion).matches
}

let refreshRafId = null

/**
 * Coalesces multiple ScrollTrigger.refresh() requests onto a single animation frame.
 */
export const refreshScrollTrigger = () => {
  if (typeof window === 'undefined') return
  if (refreshRafId !== null) {
    window.cancelAnimationFrame(refreshRafId)
  }
  refreshRafId = window.requestAnimationFrame(() => {
    refreshRafId = null
    ScrollTrigger.refresh()
  })
}

/**
 * Builds a normalized ScrollTrigger configuration object.
 */
export const createScrollTriggerConfig = (trigger, overrides = {}) => ({
  trigger,
  start: ANIMATION_TOKENS.scrollTrigger.start,
  once: ANIMATION_TOKENS.scrollTrigger.once,
  ...overrides,
})

export { gsap, ScrollTrigger, useGSAP }
