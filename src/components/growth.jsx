import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Globe2, Factory, ArrowRight } from 'lucide-react'
import ActivityCarousel from './ui/ActivityCarousel'
import ScrollReveal from './animations/ScrollReveal'
import StaggerReveal from './animations/StaggerReveal'
import { MarineLineAccent, OceanWave } from './ui/OceanWave'
import usePageAnimations from '../hooks/usePageAnimations'
import Activity1 from '../assets/activity1.jpeg'
import Activity2 from '../assets/activity2.jpeg'
import Activity3 from '../assets/activity3.jpeg'
import Activity4 from '../assets/activity4.jpeg'

const stats = [
  {
    icon: Factory,
    label: 'Production Capacity Target',
    value: '[ TO CONFIRM ]',
    unit: 'Tonnes / Projected 2027',
    description: 'Scaling industrial canning throughput to meet high-volume buyer contracts.',
  },
  {
    icon: Globe2,
    label: 'Export Markets Reach',
    value: '[ TO CONFIRM ]',
    unit: 'Targeted Destination Zones',
    description: 'Supplying retail and foodservice partners across regional and global markets.',
  },
]

const activities = [Activity1, Activity2, Activity3, Activity4]

const Growth = () => {
  const growthRef = useRef(null)

  usePageAnimations(
    ({ gsap, mm, tokens, scope }) => {
      mm.add(
        `${tokens.breakpoints.motionAllowed} and ${tokens.breakpoints.desktop}`,
        () => {
          gsap.fromTo(
            '[data-growth-glow="top"]',
            { yPercent: -10 },
            {
              yPercent: 12,
              ease: tokens.ease.none,
              scrollTrigger: {
                trigger: scope.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          )

          gsap.fromTo(
            '[data-growth-glow="bottom"]',
            { yPercent: 10 },
            {
              yPercent: -12,
              ease: tokens.ease.none,
              scrollTrigger: {
                trigger: scope.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          )
        }
      )
    },
    { scope: growthRef }
  )

  return (
    <section
      ref={growthRef}
      className="relative overflow-hidden bg-[#0D3241] pt-16 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Decorative ambient background glows */}
      <div
        aria-hidden="true"
        data-growth-glow="top"
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#00BFA5]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-growth-glow="bottom"
        className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-[#1FC7B5]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-10 lg:px-20">
        
        {/* Section Header */}
        <ScrollReveal y={24}>
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#1FC7B5]" />
              <span className="font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#1FC7B5]">
                Growth At A Glance
              </span>
            </div>

            <h2 className="mt-4 font-cairo-bold text-3xl font-bold text-white sm:text-4xl">
              MEASURING EXPANSION & CAPACITY
            </h2>
            <div className="mt-2 flex items-center justify-center">
              <MarineLineAccent color="#1FC7B5" />
            </div>
            <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-white/75 sm:text-base">
              Tracking our industrial trajectory, facility enhancements, and expanding global distribution network.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Cards Grid */}
        <StaggerReveal
          stagger={0.14}
          y={24}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={i}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-[#1FC7B5]/60 hover:bg-white/[0.09]"
              >
                <div className="flex items-start justify-between">
                  <p className="font-cairo-bold text-sm font-semibold uppercase tracking-wider text-white/80">
                    {s.label}
                  </p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#1FC7B5] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="my-6">
                  <span className="font-cairo-bold text-3xl font-bold tracking-tight text-[#1FC7B5] sm:text-4xl">
                    {s.value}
                  </span>
                  <p className="mt-1 text-xs font-medium text-white/60">{s.unit}</p>
                </div>

                <p className="border-t border-white/10 pt-4 text-xs leading-relaxed text-white/70">
                  {s.description}
                </p>
              </div>
            )
          })}
        </StaggerReveal>

        {/* Action Link */}
        <ScrollReveal delay={0.18} y={18} className="mt-10 flex justify-center">
          <Link
            to="/GrowthStatistics"
            className="group inline-flex items-center gap-2 rounded-full border border-[#1FC7B5] bg-transparent px-8 py-3.5 font-cairo-bold text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1FC7B5] hover:text-[#0D3241]"
          >
            <span>View Full Growth Statistics</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        {/* Operational Footage Carousel */}
        <div className="mt-16">
          <ScrollReveal delay={0.12} y={24}>
            <div className="mb-6 text-center">
              <span className="font-cairo-bold text-xs font-bold uppercase tracking-[0.16em] text-[#1FC7B5]">
                Facility Operations
              </span>
              <h3 className="mt-1 font-cairo-bold text-lg font-bold text-white">
                Authentic Production & Canning In Action
              </h3>
            </div>
            
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm sm:p-6">
              <ActivityCarousel
                images={activities}
                imageWidth="360px"
                imageHeight="230px"
                speed={28}
                className="my-2"
              />
            </div>
          </ScrollReveal>
        </div>

      </div>

      {/* Wave transition into contact/inquiry section */}
      <div className="absolute bottom-0 left-0 right-0">
        <OceanWave fill="#0d2137" height="h-8 sm:h-12" />
      </div>
    </section>
  )
}

export default Growth
