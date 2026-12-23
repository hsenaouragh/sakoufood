import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, ShieldCheck, FileCheck, Target, Eye } from 'lucide-react'
import SakouBg from '../assets/sakou-bg.png'
import Activity1 from '../assets/activity1.jpeg'
import Activity2 from '../assets/activity2.jpeg'
import Activity4 from '../assets/activity4.jpeg'
import Timeline from '../components/ui/TimeLine'
import ScrollReveal from '../components/animations/ScrollReveal'
import StaggerReveal from '../components/animations/StaggerReveal'
import ParallaxImage from '../components/animations/ParallaxImage'
import { MarineLineAccent } from '../components/ui/OceanWave'
import ImageWithSkeleton from '../components/ui/ImageWithSkeleton'
import usePageAnimations from '../hooks/usePageAnimations'
import { refreshScrollTrigger } from '../animations/gsapConfig'

/* ==================================================================
   DATA: edit here, the sections below are fully data-driven
================================================================== */
const PRODUCTS_PATH = '/Products'
const CONTACT_PATH = '/Home#contact'

const CATEGORIES = [
  {
    id: 'tuna',
    label: 'Tuna',
    title: 'Tuna Products',
    description: 'Explore our canned tuna products, solid packs and catering formats.',
    image: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=800&q=80',
    alt: 'Packaged tuna product range',
  },
  {
    id: 'sardines',
    label: 'Sardines',
    title: 'Sardine Products',
    description: 'Discover our wild-caught sardine line in vegetable oil and tomato sauces.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    alt: 'Packaged sardine product range',
  },
]

const PILLARS = [
  {
    id: 'mission',
    title: 'MISSION',
    footerLabel: 'OUR FOUNDATION',
    text: 'Provide canned tuna and sardine products that consistently meet professional buyers’ requirements, with an uncompromising focus on food safety and quality.',
    image: Activity1,
    alt: 'Workers overseeing canned seafood along a stainless steel production line',
    icon: Target,
    offsetClass: '',
  },
  {
    id: 'vision',
    title: 'VISION',
    footerLabel: 'OUR DIRECTION',
    text: 'Build lasting, mutually beneficial alliances with international retail chains and seafood distributors through dependable supply and modernization.',
    image: Activity4,
    alt: 'Modern automated canning machinery operated under controlled hygiene protocols',
    icon: Eye,
    offsetClass: 'md:mt-8',
  },
  {
    id: 'values',
    title: 'VALUES',
    footerLabel: 'OUR PRINCIPLES',
    text: 'Quality, transparency, and operational responsibility guide every stage of our work—from vessel offloading and sealing to partner relations.',
    image: Activity2,
    alt: 'Quality assurance specialists inspecting sealed cans and documentation together',
    icon: ShieldCheck,
    offsetClass: 'md:mt-3',
  },
]

const COMMITMENTS = [
  {
    number: '01',
    icon: Award,
    title: 'Product Quality',
    text: 'Committed to maintaining product quality, organoleptic freshness and consistency throughout our canning activities.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Food Safety',
    text: 'Recognizing the critical importance of hygiene, cold chain integrity and applicable safety regulations in the seafood industry.',
  },
  {
    number: '03',
    icon: FileCheck,
    title: 'Transparency',
    text: 'Providing clear product documentation, catch origins, and maintaining transparent communication with international business partners.',
  },
]

const MILESTONES = [
  {
    year: '[Year]',
    title: 'Company established',
    description: 'Founding story and original industrial activity to be confirmed.',
    image: '',
    placeholder: true,
  },
  {
    year: '[Year]',
    title: 'Business development',
    description: "Key developments in the company's production facilities and lines to be confirmed.",
    image: '',
    placeholder: true,
  },
  {
    year: '[Year]',
    title: 'Market expansion',
    description: 'New product ranges and destination markets entered to be confirmed.',
    image: '',
    placeholder: true,
  },
]

const SectionHeading = ({ eyebrow, title, text }) => (
  <div>
    <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0E6B67]'>
      {eyebrow}
    </span>
    <h2 className='mt-3 font-cairo-bold text-3xl font-bold leading-tight text-[#0D223F] sm:text-4xl'>
      {title}
    </h2>
    <div className='mt-2'>
      <MarineLineAccent color='#00BFA5' />
    </div>
    {text && (
      <p className='mt-4 max-w-xl text-sm font-medium leading-relaxed text-[#445869] sm:text-base'>
        {text}
      </p>
    )}
  </div>
)



const CategoryCard = ({ item }) => {
  return (
    <Link
      to={PRODUCTS_PATH}
      aria-label={`${item.title}: explore products`}
      className='group flex h-full flex-col overflow-hidden rounded-2xl border border-[#0D223F]/8 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00BFA5]'
    >
      <div className='aspect-[16/10] overflow-hidden bg-[#E0F2EF]'>
        <ImageWithSkeleton
          src={item.image}
          alt={item.alt}
          aspectRatio='aspect-[16/10]'
          imgClassName='transition-transform duration-700 ease-out group-hover:scale-105'
        />
      </div>

      <div className='flex flex-1 flex-col p-6'>
        <span className='font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#00BFA5]'>
          {item.label} Range
        </span>
        <h3 className='mt-1 font-cairo-bold text-xl font-bold text-[#0D223F]'>{item.title}</h3>
        <p className='mt-2 text-sm font-medium leading-relaxed text-[#445869]'>{item.description}</p>
        <span className='mt-5 inline-flex items-center gap-2 font-cairo-bold text-sm font-bold text-[#0E6B67] transition-colors group-hover:text-[#00BFA5]'>
          Explore Products
          <ArrowRight
            className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1'
            aria-hidden='true'
          />
        </span>
      </div>
    </Link>
  )
}

/* ==================================================================
   PAGE COMPONENT
================================================================== */
const InfoPage = () => {
  const pageRef = useRef(null)

  usePageAnimations(
    ({ gsap, mm, tokens }) => {
      mm.add(tokens.breakpoints.motionAllowed, () => {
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
      })

      mm.add(
        `${tokens.breakpoints.motionAllowed} and ${tokens.breakpoints.desktop}`,
        () => {
          const ctaSection = pageRef.current?.querySelector('#work-with-us')
          if (!ctaSection) return

          gsap.fromTo(
            '[data-info-glow]',
            { yPercent: -10 },
            {
              yPercent: 12,
              ease: tokens.ease.none,
              scrollTrigger: {
                trigger: ctaSection,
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
      
      {/* 1. EDITORIAL HERO SECTION */}
      <section className='relative bg-white px-5 py-14 sm:px-10 lg:px-20 lg:py-24'>
        <div className='mx-auto max-w-6xl'>
          <div className='grid items-center gap-12 lg:grid-cols-12 lg:gap-16'>
            
            {/* Left: Text Content */}
            <div className='lg:col-span-7'>
              <ScrollReveal immediate y={22}>

                <h1 className='mt-4 font-cairo-bold text-4xl font-bold text-[#0D223F] sm:text-5xl lg:text-6xl'>
                  WHO WE ARE
                </h1>

                <div data-marine-line className='mt-3'>
                  <MarineLineAccent color='#00BFA5' />
                </div>

                <p className='mt-5 text-base font-medium leading-relaxed text-[#445869] sm:text-lg'>
                  Sakou Food is an international seafood company dedicated to the needs of professional buyers, distributors, and commercial retail chains.
                </p>

                <p className='mt-3 text-sm font-medium leading-relaxed text-[#445869]'>
                  We combine modern processing infrastructure with disciplined quality assurance, rigorous temperature controls, and complete supply chain transparency.
                </p>

                <div className='mt-8 flex flex-wrap gap-4'>
                  <a
                    href='#mission-values'
                    className='inline-flex items-center justify-center rounded-xl bg-[#0D223F] px-6 py-3 font-cairo-bold text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#00BFA5] hover:text-[#0D223F]'
                  >
                    Our Mission & Values
                  </a>
                  <a
                    href='#our-commitment'
                    className='inline-flex items-center justify-center rounded-xl border border-[#0D223F]/20 px-6 py-3 font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#0D223F] transition-all hover:border-[#0D223F]'
                  >
                    Quality Commitment
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Authentic Facility/Brand Imagery */}
            <div className='lg:col-span-5'>
              <ScrollReveal immediate clip clipDirection='up' y={20} delay={0.14}>
                <div className='group relative overflow-hidden rounded-3xl border border-[#0D223F]/10 shadow-xl'>
                  <ParallaxImage yPercent={7} scale={1.1} className='h-[340px] w-full sm:h-[400px]'>
                    <img
                      src={SakouBg}
                      alt='Sakou Food corporate production facilities'
                      onLoad={refreshScrollTrigger}
                      className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105'
                    />
                  </ParallaxImage>
                  <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D223F]/85 via-transparent to-transparent' />
                  <div className='pointer-events-none absolute bottom-5 left-5 right-5 text-white'>
                    <span className='font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#00BFA5]'>
                      Canning Excellence
                    </span>
                    <p className='text-sm font-medium text-white/90'>
                      Modern seafood processing tailored for international distribution.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MISSION, VISION AND VALUES */}
      <section
        id='mission-values'
        className='relative overflow-hidden bg-[#E0F2EF] px-5 pb-20 pt-16 sm:px-10 lg:px-20 lg:pb-28 lg:pt-24'
      >
        <div className='relative z-10 mx-auto max-w-6xl'>
          <ScrollReveal y={24}>
            <div className='mx-auto max-w-2xl text-center'>
              <div className='flex items-center justify-center gap-4'>
                <span className='h-px w-10 bg-[#0E6B67]/50 sm:w-14' aria-hidden='true' />
                <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.2em] text-[#0E6B67]'>
                  Strategic Foundation
                </span>
                <span className='h-px w-10 bg-[#0E6B67]/50 sm:w-14' aria-hidden='true' />
              </div>

              <h2 className='mt-3 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl lg:text-[42px]'>
                MISSION, VISION AND VALUES
              </h2>

              <p className='mt-3 text-sm font-medium text-[#445869] sm:text-base'>
                The guiding principles that steer our day-to-day operations and partnerships.
              </p>

              <div data-marine-line className='mt-3 flex justify-center'>
                <MarineLineAccent color='#00BFA5' />
              </div>
            </div>
          </ScrollReveal>

          {/* Connected 3-card flow */}
          <div className='relative mt-12 md:mt-14'>
            {/* Smooth connecting teal wave line behind cards (desktop/tablet) */}
            <svg
              aria-hidden='true'
              viewBox='0 0 1200 180'
              fill='none'
              preserveAspectRatio='none'
              className='pointer-events-none absolute inset-x-0 top-1/2 hidden h-40 w-full -translate-y-1/2 md:block'
            >
              <path
                d='M40 96 C 220 12, 340 20, 480 68 C 630 120, 770 132, 920 82 C 1020 48, 1100 58, 1160 88'
                stroke='#00BFA5'
                strokeWidth='2.5'
                strokeLinecap='round'
                opacity='0.75'
              />
            </svg>

            <StaggerReveal
              stagger={0.12}
              y={24}
              className='relative z-10 grid grid-cols-1 items-start gap-7 md:grid-cols-3 md:gap-8 lg:gap-10'
            >
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <article
                    key={pillar.id}
                    className={`group flex flex-col overflow-hidden rounded-[22px] border border-[#0D223F]/8 bg-white shadow-[0_12px_32px_-16px_rgba(13,34,63,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(13,34,63,0.28)] ${pillar.offsetClass}`}
                  >
                    {/* Top photo with curved white cutout */}
                    <div className='relative aspect-[16/10] w-full overflow-hidden bg-[#0D223F]'>
                      <img
                        src={pillar.image}
                        alt={pillar.alt}
                        loading='lazy'
                        decoding='async'
                        onLoad={refreshScrollTrigger}
                        className='h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
                      />
                      <svg
                        aria-hidden='true'
                        viewBox='0 0 400 56'
                        preserveAspectRatio='none'
                        className='pointer-events-none absolute -bottom-px left-0 h-11 w-full text-white'
                      >
                        <path
                          d='M0 14 C 110 2, 240 44, 400 54 L400 56 L0 56 Z'
                          fill='currentColor'
                        />
                      </svg>
                    </div>

                    {/* Content */}
                    <div className='relative flex flex-1 flex-col px-6 pb-7 pt-2 sm:px-7'>
                      {/* Circular icon badge overlapping the wave */}
                      <div className='-mt-12 mb-4 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#E0F2EF] text-[#0E6B67] shadow-sm transition-transform duration-300 group-hover:scale-105'>
                        <Icon className='h-6 w-6 stroke-[2]' aria-hidden='true' />
                      </div>

                      <h3 className='font-cairo-bold text-xl font-bold tracking-wide text-[#0D223F]'>
                        {pillar.title}
                      </h3>

                      <p className='mt-2.5 text-sm font-medium leading-relaxed text-[#445869]'>
                        {pillar.text}
                      </p>

                      <div className='mt-5 flex items-center gap-2.5 pt-1'>
                        <span className='h-0.5 w-6 bg-[#00BFA5]' aria-hidden='true' />
                        <span className='font-cairo-bold text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E6B67]'>
                          {pillar.footerLabel}
                        </span>
                      </div>
                    </div>
                  </article>
                )
              })}
            </StaggerReveal>
          </div>
        </div>

        {/* Subtle layered ocean waves at bottom */}
        <svg
          aria-hidden='true'
          viewBox='0 0 1440 120'
          fill='none'
          preserveAspectRatio='none'
          className='pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24'
        >
          <path
            d='M0 64 C 240 18, 480 108, 720 68 C 960 28, 1200 94, 1440 52 L1440 120 L0 120 Z'
            fill='#00BFA5'
            opacity='0.14'
          />
          <path
            d='M0 84 C 280 116, 560 44, 860 78 C 1100 104, 1280 68, 1440 82 L1440 120 L0 120 Z'
            fill='#00BFA5'
            opacity='0.18'
          />
        </svg>
      </section>

      {/* 3. EXPERTISE & CAPABILITIES */}
      <section className='bg-white px-5 py-16 sm:px-10 lg:px-20 lg:py-20'>
        <div className='mx-auto max-w-6xl'>
          
          <ScrollReveal y={24}>
            <div className='mb-10'>
              <span className='font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#0E6B67]'>
                Company Overview
              </span>
              <h2 className='mt-2 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl'>
                Our Expertise &amp; Capabilities
              </h2>
              <p className='mt-2 max-w-2xl text-sm leading-relaxed text-[#445869] sm:text-base'>
                Discover our business activities, product line specifications, and export readiness for professional seafood buyers.
              </p>
            </div>
          </ScrollReveal>

          <StaggerReveal stagger={0.12} y={24} className='grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12'>
            
            {/* Left: Areas of expertise */}
            <div className='flex flex-col rounded-2xl border border-[#0D223F]/10 bg-[#F9FBFA] p-6 sm:p-8'>
              <h3 className='font-cairo-bold text-lg font-bold text-[#0D223F]'>
                Areas of Expertise
              </h3>

              <div className='mt-4 flex flex-col divide-y divide-[#0D223F]/10'>
                <div className='py-4'>
                  <h4 className='font-cairo-bold text-sm font-bold text-[#0E6B67]'>
                    Canned Seafood Specialization
                  </h4>
                  <p className='mt-1 text-xs leading-relaxed text-[#445869]'>
                    High-grade tuna and sardine canning catering to retail brands, white-label contracts, and institutional food service.
                  </p>
                </div>

                <div className='py-4'>
                  <h4 className='font-cairo-bold text-sm font-bold text-[#0E6B67]'>
                    Flexible Formats &amp; Packaging
                  </h4>
                  <p className='mt-1 text-xs leading-relaxed text-[#445869]'>
                    Round cans, club formats, lithographed finishes, and master carton options tailored to regional distribution preferences.
                  </p>
                </div>

                <div className='py-4'>
                  <h4 className='font-cairo-bold text-sm font-bold text-[#0E6B67]'>
                    International Quality Assurance
                  </h4>
                  <p className='mt-1 text-xs leading-relaxed text-[#445869]'>
                    Ongoing batch inspection, hermetic seal validation, and rigorous cold chain management.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Company details table */}
            <div className='rounded-2xl border border-[#00BFA5]/30 bg-[#E0F2EF]/40 p-6 sm:p-8'>
              <h3 className='font-cairo-bold text-lg font-bold text-[#0D223F]'>
                Operational Profile
              </h3>

              <div className='mt-4 flex flex-col divide-y divide-[#0D223F]/10'>
                <div className='flex justify-between py-3 text-xs'>
                  <span className='font-medium text-[#445869]'>Primary Activity</span>
                  <span className='font-cairo-bold font-bold text-[#0D223F]'>Seafood Processing &amp; Canning</span>
                </div>
                <div className='flex justify-between py-3 text-xs'>
                  <span className='font-medium text-[#445869]'>Core Species</span>
                  <span className='font-cairo-bold font-bold text-[#0D223F]'>Tuna &amp; Sardines</span>
                </div>
                <div className='flex justify-between py-3 text-xs'>
                  <span className='font-medium text-[#445869]'>Target Clientele</span>
                  <span className='font-cairo-bold font-bold text-[#0D223F]'>Supermarkets, Wholesalers, Foodservice</span>
                </div>
                <div className='flex justify-between py-3 text-xs'>
                  <span className='font-medium text-[#445869]'>Commercial Inquiries</span>
                  <span className='font-cairo-bold font-bold text-[#00BFA5]'>Active &amp; Welcomed</span>
                </div>
              </div>

              <div className='mt-6 rounded-xl border border-[#0D223F]/5 bg-white p-4'>
                <p className='text-xs leading-relaxed text-[#445869]'>
                  Commercial specifications, batch availability and delivery timelines are confirmed upon formal contact with our export desk.
                </p>
              </div>
            </div>

          </StaggerReveal>

          {/* Product Category Cards */}
          <div className='mt-12'>
            <ScrollReveal y={18} className='mb-6'>
              <h3 className='font-cairo-bold text-xl font-bold text-[#0D223F]'>
                Our Main Product Lines
              </h3>
            </ScrollReveal>
            <StaggerReveal stagger={0.12} y={24} className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              {CATEGORIES.map((cat) => (
                <CategoryCard key={cat.id} item={cat} />
              ))}
            </StaggerReveal>
          </div>

        </div>
      </section>

      {/* 4. QUALITY & RESPONSIBILITY SECTION */}
      <section id='our-commitment' className='relative overflow-hidden bg-[#0d2137] px-5 py-16 sm:px-10 lg:px-20 lg:py-24'>
        <div className='mx-auto max-w-6xl'>
          
          <ScrollReveal y={24}>
            <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#1FC7B5]'>
              Integrity &amp; Standards
            </span>
            <h2 className='mt-2 font-cairo-bold text-3xl font-bold text-white sm:text-4xl'>
              Quality Standards &amp; Responsibility
            </h2>
            <div data-marine-line className='mt-2'>
              <MarineLineAccent color='#1FC7B5' />
            </div>
          </ScrollReveal>

          <div className='mt-10 grid gap-10 md:grid-cols-2 md:items-center md:gap-14'>
            
            {/* Left Column */}
            <ScrollReveal y={24} delay={0.08}>
              <div className='flex flex-col gap-5'>
                <h3 className='font-cairo-bold text-xl font-bold text-[#1FC7B5]'>
                  Our Quality Commitment
                </h3>
                <p className='text-sm leading-relaxed text-white/80'>
                  We place quality and transparency at the core of every partnership. Food safety, complete traceability, and hermetic sealing protocols are reinforced through verified laboratory tests and official sanitary compliance.
                </p>
                <p className='text-xs leading-relaxed text-white/60'>
                  Contact our quality assurance desk for complete dossiers on sourcing zones, environmental commitments, and export certification compliance.
                </p>

                <StaggerReveal stagger={0.1} y={18} className='mt-4 flex flex-col gap-3'>
                  {COMMITMENTS.map((c) => {
                    const Icon = c.icon
                    return (
                      <div key={c.number} className='flex items-start gap-4 rounded-xl border border-white/5 bg-white/[0.05] p-4'>
                        <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#1FC7B5]'>
                          <Icon className='h-5 w-5' />
                        </div>
                        <div>
                          <h4 className='font-cairo-bold text-sm font-bold text-white'>
                            {c.title}
                          </h4>
                          <p className='mt-1 text-xs text-white/70'>
                            {c.text}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </StaggerReveal>
              </div>
            </ScrollReveal>

            {/* Right Column: Documentation Card */}
            <ScrollReveal y={26} delay={0.14}>
              <div className='rounded-3xl border border-white/10 bg-white/[0.07] p-7 shadow-2xl backdrop-blur-md sm:p-9'>
                <h3 className='font-cairo-bold text-xl font-bold text-white'>
                  Commercial Documentation
                </h3>
                <p className='mt-2 text-xs text-white/70'>
                  The following verifiable documentation dossiers are compiled for each export dispatch:
                </p>

                <StaggerReveal stagger={0.1} y={14} delay={0.1} className='mt-6 flex flex-col gap-4'>
                  <div className='border-b border-white/10 pb-4'>
                    <h4 className='font-cairo-bold text-sm font-semibold text-[#1FC7B5]'>
                      Standards &amp; Health Certificates
                    </h4>
                    <p className='mt-1 text-xs text-white/70'>
                      Official sanitary health certificates and microbiological analyses per production lot.
                    </p>
                  </div>

                  <div className='border-b border-white/10 pb-4'>
                    <h4 className='font-cairo-bold text-sm font-semibold text-[#1FC7B5]'>
                      Traceability &amp; Catch Origin
                    </h4>
                    <p className='mt-1 text-xs text-white/70'>
                      Validated vessel catch documents, species verification, and port of landing logs.
                    </p>
                  </div>

                  <div>
                    <h4 className='font-cairo-bold text-sm font-semibold text-[#1FC7B5]'>
                      Customs &amp; Export Compliance
                    </h4>
                    <p className='mt-1 text-xs text-white/70'>
                      Certificates of origin, commercial invoices, and packing manifests configured to destination regulations.
                    </p>
                  </div>
                </StaggerReveal>
              </div>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* 5. OUR JOURNEY & TIMELINE */}
      <section id='our-journey' className='bg-white px-5 py-16 sm:px-10 lg:px-20 lg:py-24'>
        <div className='mx-auto max-w-6xl'>
          <ScrollReveal y={24}>
            <SectionHeading
              eyebrow='Our journey'
              title='Growing Through Experience'
              text='Milestones shaping Sakou Food and its continuous development in the seafood processing and export sector.'
            />
          </ScrollReveal>

          <Timeline className='mt-14' milestones={MILESTONES} />
        </div>
      </section>

      {/* 6. BUSINESS INQUIRY CTA */}
      <section id='work-with-us' className='relative overflow-hidden bg-[#0D223F] px-5 py-16 sm:px-10 lg:px-20 lg:py-24'>
        <div data-info-glow aria-hidden='true' className='pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#00BFA5]/15 blur-3xl' />
        <div data-info-glow aria-hidden='true' className='pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#0E6B67]/30 blur-3xl' />

        <ScrollReveal y={24}>
          <div className='relative mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between'>
            <div className='max-w-2xl'>
              <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#00BFA5]'>
                Let&apos;s work together
              </span>
              <h2 className='mt-3 font-cairo-bold text-3xl font-bold leading-tight text-white sm:text-4xl'>
                Looking for a Reliable Seafood Export Partner?
              </h2>
              <p className='mt-4 text-sm font-medium leading-relaxed text-white/75 sm:text-base'>
                Get in touch with our commercial desk to discuss container volumes, specifications, and supply contracts.
              </p>
            </div>

            <Link
              to={CONTACT_PATH}
              className='group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#00BFA5] px-8 py-4 font-cairo-bold text-sm font-bold text-[#0D223F] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00BFA5] motion-reduce:transition-none motion-reduce:hover:translate-y-0'
            >
              Contact Our Team
              <ArrowRight
                className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0'
                aria-hidden='true'
              />
            </Link>
          </div>
        </ScrollReveal>
      </section>

    </div>
  )
}

export default InfoPage
