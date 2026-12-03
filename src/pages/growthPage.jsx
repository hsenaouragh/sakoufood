import { useRef } from 'react'
import GrowthTable from '../components/ui/table'
import Timeline from '../components/ui/TimeLine'
import ScrollReveal from '../components/animations/ScrollReveal'
import StaggerReveal from '../components/animations/StaggerReveal'
import { MarineLineAccent } from '../components/ui/OceanWave'
import usePageAnimations from '../hooks/usePageAnimations'
import { TrendingUp, Users, Truck, Package, Snowflake, Globe2 } from 'lucide-react'

const stats = [
  { icon: TrendingUp, label: 'Annual Production Capacity', value: '[ TO CONFIRM ]', unit: 'Metric Tonnes / Target' },
  { icon: Users, label: 'Industrial Workforce', value: '[ TO CONFIRM ]', unit: 'Specialized Personnel' },
  { icon: Truck, label: 'Distribution Reach', value: '[ TO CONFIRM ]', unit: 'Domestic & Regional Corridors' },
  { icon: Package, label: 'Packaging & Can Formats', value: '[ TO CONFIRM ]', unit: 'Available SKUs & Formats' },
  { icon: Snowflake, label: 'Controlled Cold Storage', value: '[ TO CONFIRM ]', unit: 'Cubic Meters Capacity' },
  { icon: Globe2, label: 'Target Export Markets', value: '[ TO CONFIRM ]', unit: 'International Destination Zones' },
]

// EDIT ME: every entry is a placeholder until verified information is supplied.
const DEVELOPMENT_MILESTONES = [
  {
    year: '[Year]',
    title: 'Industrial facility installation',
    description: 'Initial factory commissioning and equipment validation to be confirmed.',
    image: '',
    placeholder: true,
  },
  {
    year: '[Year]',
    title: 'Capacity expansion & canning lines',
    description: 'Scaling of automated filling, hermetic sealing and sterilization lines.',
    image: '',
    placeholder: true,
  },
  {
    year: '[Year]',
    title: 'International export certification',
    description: 'Upcoming milestones, foreign market authorizations and export audits.',
    image: '',
    placeholder: true,
  },
]

const GrowthPage = () => {
  const pageRef = useRef(null)

  usePageAnimations(
    ({ gsap, mm, tokens }) => {
      mm.add(tokens.breakpoints.motionAllowed, () => {
        // Subtle SVG marine accent line draw
        const paths = pageRef.current?.querySelectorAll('[data-marine-line] path')
        paths?.forEach((path) => {
          const len = path.getTotalLength?.()
          if (!len) return
          gsap.fromTo(
            path,
            { strokeDasharray: len, strokeDashoffset: len },
            {
              strokeDashoffset: 0,
              duration: 0.9,
              ease: tokens.ease.smooth,
              scrollTrigger: {
                trigger: path,
                start: 'top 90%',
                once: true,
              },
            }
          )
        })

        // Count-up animation strictly for verified numerical statistics
        const counters = pageRef.current?.querySelectorAll('[data-count-target]')
        counters?.forEach((el) => {
          const target = Number(el.getAttribute('data-count-target'))
          if (!Number.isFinite(target)) return
          const prefix = el.getAttribute('data-count-prefix') || ''
          const proxy = { value: 0 }

          gsap.to(proxy, {
            value: target,
            duration: 1.15,
            ease: tokens.ease.smooth,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(proxy.value)}`
            },
            onComplete: () => {
              el.textContent = `${prefix}${target}`
            },
          })
        })
      })

      mm.add(
        `${tokens.breakpoints.motionAllowed} and ${tokens.breakpoints.desktop}`,
        () => {
          const perfSection = pageRef.current?.querySelector('#performance-glance')
          if (!perfSection) return

          gsap.fromTo(
            '[data-growth-glow="left"]',
            { yPercent: -10 },
            {
              yPercent: 12,
              ease: tokens.ease.none,
              scrollTrigger: {
                trigger: perfSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          )

          gsap.fromTo(
            '[data-growth-glow="right"]',
            { yPercent: 10 },
            {
              yPercent: -12,
              ease: tokens.ease.none,
              scrollTrigger: {
                trigger: perfSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          )
        }
      )
    },
    { scope: pageRef }
  )

  return (
    <div ref={pageRef} className='flex flex-col'>
      
      {/* 1. HERO: DEVELOPMENT IN PERSPECTIVE */}
      <section className='relative bg-white px-5 py-14 sm:px-10 lg:px-20 lg:py-20'>
        <div className='mx-auto max-w-6xl'>
          <ScrollReveal immediate y={22}>
            <div className='inline-flex items-center gap-2 rounded-full border border-[#00bfa5]/30 bg-[#E0F2EF] px-4 py-1.5'>
              <span className='h-2 w-2 rounded-full bg-[#00bfa5]' />
              <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0D223F]'>
                Growth Statistics &amp; Metrics
              </span>
            </div>

            <h1 className='mt-4 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl lg:text-5xl'>
              OUR DEVELOPMENT, IN PERSPECTIVE
            </h1>

            <div data-marine-line className='mt-3'>
              <MarineLineAccent color='#00bfa5' />
            </div>

            <p className='mt-4 max-w-2xl text-sm font-medium leading-relaxed text-[#445869] sm:text-base'>
              Explore our industrial capacity, workforce growth, product scope and distribution footprint over time. All figures are published alongside their verified reporting period and supporting audit documentation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. PERFORMANCE AT A GLANCE */}
      <section
        id="performance-glance"
        className="relative overflow-hidden bg-[#0D3241] px-5 py-16 sm:px-10 lg:px-20 lg:py-24"
      >
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          data-growth-glow="left"
          className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-[#00BFA5]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          data-growth-glow="right"
          className="pointer-events-none absolute right-0 bottom-10 h-80 w-80 rounded-full bg-[#1FC7B5]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl">
          <ScrollReveal y={24}>
            <span className="font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#1FC7B5]">
              Operational Indicators
            </span>
            <h2 className="mt-2 font-cairo-bold text-2xl font-bold text-white sm:text-3xl">
              COMPANY PERFORMANCE AT A GLANCE
            </h2>
            <div data-marine-line className="mt-2">
              <MarineLineAccent color="#1FC7B5" />
            </div>
          </ScrollReveal>

          <StaggerReveal
            stagger={0.09}
            y={22}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {stats.map((s, i) => {
              const Icon = s.icon
              return (
                <div
                  key={i}
                  className="group flex min-h-[190px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#1FC7B5]/60 hover:bg-white/[0.09]"
                >
                  <div className="flex items-start justify-between">
                    <p className="font-cairo-bold text-xs font-semibold uppercase tracking-wider text-white/80">
                      {s.label}
                    </p>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#1FC7B5] transition-transform duration-200 group-hover:scale-110">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="my-3">
                    <span className="font-cairo-bold text-2xl font-bold text-[#1FC7B5] sm:text-3xl">
                      {s.value}
                    </span>
                  </div>

                  <p className="border-t border-white/10 pt-2.5 text-xs font-medium text-white/60">
                    {s.unit}
                  </p>
                </div>
              )
            })}
          </StaggerReveal>
        </div>
      </section>

      {/* 3. GROWTH OVER TIME & TABLE */}
      <section id='growth-over-time' className='bg-white px-5 py-16 sm:px-10 lg:px-20 lg:py-24'>
        <div className='mx-auto max-w-6xl'>
          <ScrollReveal y={24}>
            <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0E6B67]'>
              Comparative Reporting
            </span>
            <h2 className='mt-2 font-cairo-bold text-3xl font-bold text-[#0D223F]'>
              Growth Over Time
            </h2>
            <div data-marine-line className='mt-2'>
              <MarineLineAccent color='#00BFA5' />
            </div>
            <p className='mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[#445869] sm:text-base'>
              Compare like-for-like annual measures. Figures remain unpopulated until commercial reporting periods and external audits are completed.
            </p>
          </ScrollReveal>

          <div className='mt-8 rounded-2xl border border-[#0D223F]/10 bg-[#F9FBFA] p-4 shadow-sm sm:p-6'>
            <GrowthTable
              maxHeight={360}
              pageSize={8}
              note='Each published metric includes strict specification definitions, verification lot dates and source documentation.'
            />
          </div>
        </div>
      </section>

      {/* 4. DISTRIBUTION AND MARKETS SERVED */}
      <section className='relative bg-[#E0F2EF] px-5 py-16 sm:px-10 lg:px-20 lg:py-24'>
        <div className='mx-auto max-w-6xl'>
          <ScrollReveal y={24}>
            <div className='mx-auto max-w-2xl text-center'>
              <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0E6B67]'>
                Market Footprint
              </span>
              <h2 className='mt-2 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl'>
                Distribution &amp; Markets Served
              </h2>
              <div data-marine-line className='mt-2 flex justify-center'>
                <MarineLineAccent color='#00BFA5' />
              </div>
              <p className='mt-3 text-sm font-medium leading-relaxed text-[#445869]'>
                A strategic view of our domestic logistics channels and targeted international export corridors.
              </p>
            </div>
          </ScrollReveal>

          <StaggerReveal stagger={0.12} y={24} className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-3'>
            <div className='group flex h-full flex-col justify-between rounded-2xl border border-[#0D223F]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA5] hover:shadow-lg'>
              <div>
                <span className='font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#0E6B67]'>
                  Regional Logistics
                </span>
                <h3 className='mt-2 font-cairo-bold text-xl font-bold text-[#0D223F]'>
                  Domestic Coverage
                </h3>
                <div className='my-4 font-cairo-bold text-5xl font-bold text-[#00bfa5]'>
                  <span data-count-target='60' data-count-prefix='+'>+60</span>
                </div>
              </div>
              <p className='border-t border-[#0D223F]/10 pt-3 text-xs font-medium text-[#445869]'>
                Targeted domestic logistics hubs and supply distribution centers.
              </p>
            </div>

            <div className='group flex h-full flex-col justify-between rounded-2xl border border-[#0D223F]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA5] hover:shadow-lg'>
              <div>
                <span className='font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#0E6B67]'>
                  Maritime Trade
                </span>
                <h3 className='mt-2 font-cairo-bold text-xl font-bold text-[#0D223F]'>
                  Target Export Zones
                </h3>
                <div className='my-4 font-cairo-bold text-5xl font-bold text-[#00bfa5]'>
                  <span data-count-target='12' data-count-prefix='+'>+12</span>
                </div>
              </div>
              <p className='border-t border-[#0D223F]/10 pt-3 text-xs font-medium text-[#445869]'>
                International destination markets planned across regional maritime trade routes.
              </p>
            </div>

            <div className='group flex h-full flex-col justify-between rounded-2xl border border-[#0D223F]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA5] hover:shadow-lg'>
              <div>
                <span className='font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#0E6B67]'>
                  Quality Verification
                </span>
                <h3 className='mt-2 font-cairo-bold text-xl font-bold text-[#0D223F]'>
                  Batch Controls / Year
                </h3>
                <div className='my-4 font-cairo-bold text-5xl font-bold text-[#00bfa5]'>
                  <span data-count-target='260' data-count-prefix='+'>+260</span>
                </div>
              </div>
              <p className='border-t border-[#0D223F]/10 pt-3 text-xs font-medium text-[#445869]'>
                Standardized internal temperature, vacuum and hermetic seal test batches.
              </p>
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* 5. INVESTMENT AND DEVELOPMENT MILESTONES */}
      <section id='development-milestones' className='bg-white px-5 py-16 sm:px-10 lg:px-20 lg:py-24'>
        <div className='mx-auto max-w-6xl'>
          <ScrollReveal y={24}>
            <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0E6B67]'>
              Our Development
            </span>
            <h2 className='mt-2 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl'>
              Investment &amp; Development Milestones
            </h2>
            <div data-marine-line className='mt-2'>
              <MarineLineAccent color='#00BFA5' />
            </div>
            <p className='mt-4 max-w-xl text-sm font-medium leading-relaxed text-[#445869] sm:text-base'>
              Key capital investments, automation upgrades, and facility milestones will be published once officially documented and verified.
            </p>
          </ScrollReveal>

          <Timeline className='mt-14' milestones={DEVELOPMENT_MILESTONES} />
        </div>
      </section>

    </div>
  )
}

export default GrowthPage
