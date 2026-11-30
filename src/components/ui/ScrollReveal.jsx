import { useEffect, useRef, useState } from 'react'

/**
 * ScrollReveal Component
 * Smoothly reveals content when scrolled into view.
 * Respects prefers-reduced-motion for accessibility.
 */
export const ScrollReveal = ({
  children,
  className = '',
  delay = 0,
  duration = 600,
  yOffset = 24,
  threshold = 0.1,
  once = true,
  as: Component = 'div',
  ...props
}) => {
  const [prefersReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  const [isVisible, setIsVisible] = useState(() => prefersReducedMotion)
  const elementRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once && elementRef.current) {
            observer.unobserve(elementRef.current)
          }
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [once, threshold, prefersReducedMotion])

  const transitionStyle = prefersReducedMotion
    ? {}
    : {
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : `translateY(${yOffset}px)`,
      }

  return (
    <Component
      ref={elementRef}
      className={className}
      style={transitionStyle}
      {...props}
    >
      {children}
    </Component>
  )
}

export default ScrollReveal
