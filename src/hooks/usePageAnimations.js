import { useRef } from 'react'
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  ANIMATION_TOKENS,
  prefersReducedMotion,
  refreshScrollTrigger,
} from '../animations/gsapConfig'

/**
 * Coordinates scoped GSAP animations for a page or section component.
 * Automatically handles React StrictMode / Router cleanup via useGSAP() and
 * exposes a gsap.matchMedia() instance for responsive & reduced-motion rules.
 */
export const usePageAnimations = (setupFn, options = {}) => {
  const {
    scope: externalScope,
    dependencies = [],
    refreshOnMount = true,
    refreshDelay = 120,
    revertOnUpdate = true,
  } = options

  const internalScope = useRef(null)
  const scope = externalScope || internalScope

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia()
      const reduced = prefersReducedMotion()

      if (typeof setupFn === 'function') {
        setupFn({
          gsap,
          ScrollTrigger,
          mm,
          tokens: ANIMATION_TOKENS,
          isReducedMotion: reduced,
          scope,
          context,
          contextSafe,
        })
      }

      let rafId = null
      let timerId = null

      if (refreshOnMount && typeof window !== 'undefined') {
        rafId = window.requestAnimationFrame(() => {
          timerId = window.setTimeout(() => {
            refreshScrollTrigger()
          }, refreshDelay)
        })
      }

      return () => {
        if (rafId !== null) window.cancelAnimationFrame(rafId)
        if (timerId !== null) window.clearTimeout(timerId)
        mm.revert()
      }
    },
    { scope, dependencies, revertOnUpdate }
  )

  return scope
}

export default usePageAnimations
