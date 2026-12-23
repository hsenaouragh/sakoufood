import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { gsap, useGSAP } from '../../animations/gsapConfig'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ */
/* HookTrail                                                           */
/* Wrap the sections the hook should travel past. One fishing line     */
/* hangs from the hero's wave on the LEFT side of the page, carrying a */
/* double hook (two prongs). The hook trails the viewport as you       */
/* scroll and comes to rest just above whatever follows the wrapper    */
/* (the newsletter).                                                   */
/* ------------------------------------------------------------------ */

const HOOK_H = 52 // svg height (px)
const EYE_Y = 5 // centre of the hook's eye inside the svg (px)
const MIN_LEN = 56 // line length showing under the hero before scrolling (px)
const FOLLOW = 0.55 // hook tracks this fraction of the viewport height

/* Double hook: one shank, two curved prongs, each with a small barb */
const DoubleHook = () => (
  <svg
    width="40"
    height={HOOK_H}
    viewBox="0 0 40 52"
    fill="none"
    className="drop-shadow-[0_2px_3px_rgba(13,34,63,0.35)]"
  >
    <circle cx="20" cy="5" r="3" stroke="#00BFA5" strokeWidth="2" />
    {/* shank */}
    <path d="M20 8V28" stroke="#00BFA5" strokeWidth="2.4" strokeLinecap="round" />
    {/* left prong + barb */}
    <path
      d="M20 28C20 46 4 46 4.5 31"
      stroke="#00BFA5"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M4.5 31L8.5 35" stroke="#00BFA5" strokeWidth="2" strokeLinecap="round" />
    {/* right prong + barb */}
    <path
      d="M20 28C20 46 36 46 35.5 31"
      stroke="#00BFA5"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M35.5 31L31.5 35" stroke="#00BFA5" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const HookTrail = ({ children }) => {
  const wrapRef = useRef(null)
  const railRef = useRef(null)
  const lineRef = useRef(null)
  const hookRef = useRef(null)
  const swayRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          wide: '(min-width: 1280px)', // only where the left gutter is free of content
          reduce: '(prefers-reduced-motion: reduce)',
        },
        (ctx) => {
          const { wide, reduce } = ctx.conditions
          if (!wide) return

          const wrap = wrapRef.current
          const rail = railRef.current
          const line = lineRef.current
          const hook = hookRef.current
          const sway = swayRef.current
          if (!wrap || !rail || !line || !hook || !sway) return

          gsap.set(line, { scaleY: 0.001, transformOrigin: '50% 0%' })
          gsap.set(hook, { y: MIN_LEN })

          // Smoothed followers (instant when reduced motion is requested)
          const dur = reduce ? 0 : 0.7
          const hookTo = gsap.quickTo(hook, 'y', { duration: dur, ease: 'power3.out' })
          const lineTo = gsap.quickTo(line, 'scaleY', { duration: dur, ease: 'power3.out' })
          const swayTo = gsap.quickTo(sway, 'rotation', {
            duration: 1.2,
            ease: 'elastic.out(1, 0.35)',
          })

          const update = () => {
            const r = rail.getBoundingClientRect()
            if (!r.height) return
            const maxLen = Math.max(MIN_LEN, r.height - HOOK_H)
            const len = gsap.utils.clamp(MIN_LEN, maxLen, window.innerHeight * FOLLOW - r.top)
            hookTo(len)
            lineTo(Math.max(0.001, (len + EYE_Y) / r.height))
          }

          // Hook settles back to vertical shortly after scrolling stops
          const settle = gsap.delayedCall(0.12, () => swayTo(0)).pause()

          const st = ScrollTrigger.create({
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              update()
              if (!reduce) {
                swayTo(gsap.utils.clamp(-10, 10, self.getVelocity() / -350))
                settle.restart(true)
              }
            },
            onRefresh: update,
          })

          update()

          // Fade in once (after the hero intro on a fresh page load)
          if (!reduce) {
            gsap.fromTo(
              rail,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 1.2,
                ease: 'power2.out',
                delay: window.scrollY < 50 ? 4.4 : 0,
              }
            )
          }

          return () => {
            st.kill()
            settle.kill()
          }
        }
      )

      return () => mm.revert()
    },
    { scope: wrapRef }
  )

  return (
    <div ref={wrapRef} className="relative">
      {children}

      {/* Rail: starts on the hero's wave, ends just above the next section */}
      <div
        ref={railRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 bottom-16 right-4 z-20 hidden w-10 xl:block"
      >
        {/* knot where the line is tied to the hero */}
        <span className="absolute inset-x-0 -top-[3px] mx-auto h-1.5 w-1.5 rounded-full bg-[#00BFA5]" />

        {/* fishing line (scaled from the top) */}
        <div
          ref={lineRef}
          className="absolute inset-x-0 top-0 mx-auto h-full w-[1.5px] origin-top bg-[#00BFA5]/80"
        />

        {/* double hook (pivots from its eye) */}
        <div
          ref={hookRef}
          className="absolute inset-x-0 top-0 flex justify-center will-change-transform"
        >
          <div ref={swayRef} className="origin-top">
            <DoubleHook />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HookTrail