import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Star, Award, ShieldCheck, Truck, ArrowRight, CheckCircle2 } from 'lucide-react'
import QualityHome from '../assets/quality-home.jpeg'
import ScrollReveal from './animations/ScrollReveal'
import StaggerReveal from './animations/StaggerReveal'
import ParallaxImage from './animations/ParallaxImage'
import { MarineLineAccent } from './ui/OceanWave'
import usePageAnimations from '../hooks/usePageAnimations'
import { refreshScrollTrigger } from '../animations/gsapConfig'

/* ------------------------------------------------------------------ */
/* CORE COMMITMENTS PHOTOGRAPHY                                        */
/* Put photos in  src/assets/commitments/  named:                       */
/*   sourcing · export · traceability · distribution  (.jpg/.png/.webp) */
/* Until a file exists, a labelled navy placeholder is shown, so the    */
/* build never breaks.                                                  */
/* ------------------------------------------------------------------ */
const photos = import.meta.glob('../assets/commitments/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

const photo = (name) => {
  const key = Object.keys(photos).find((p) =>
    new RegExp(`/${name}\\.(jpe?g|png|webp)$`).test(p)
  )
  return key ? photos[key] : null
}

const COMMITMENTS = {
  sourcing: {
    icon: Star,
    label: 'Sourcing',
    title: 'SUSTAINABLE SOURCING',
    description:
      'Direct partnerships with certified ocean vessels ensuring responsibly harvested, premium-grade catch.',
    image: photo('sourcing'),
    alt: 'Fishing vessel at sea',
    placeholder: 'sourcing — fishing vessel',
  },
  export: {
    icon: Award,
    title: 'EXPORT STANDARDS',
    description:
      'Rigorous canning, hermetic sealing, and lab testing meeting strict international food safety criteria.',
    image: photo('export'),
    alt: 'Opened can of tuna on a wooden surface',
    placeholder: 'export — canned product / inspection',
  },
  traceability: {
    icon: ShieldCheck,
    title: 'BATCH TRACEABILITY',
    description:
      'End-to-end provenance tracking from catch coordinates to packaged carton for complete transparency.',
    image: photo('traceability'),
    alt: 'Gloved hands inspecting a sealed can',
    placeholder: 'traceability — packaging inspection',
  },
  distribution: {
    icon: Truck,
    title: 'GLOBAL DISTRIBUTION',
    description:
      'Reliable maritime shipping and cold chain logistics serving food service and retail partners worldwide.',
    image: photo('distribution'),
    alt: 'Container ship at sea at sunset',
    placeholder: 'distribution — container ship',
  },
}

/* Photo with branded placeholder fallback */
const Media = ({ item, className = '', ...rest }) => (
  <div className={`relative overflow-hidden bg-[#0D2137] ${className}`} {...rest}>
    {item.image ? (
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        onLoad={refreshScrollTrigger}
        className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
      />
    ) : (
      <div
        role="img"
        aria-label={item.alt}
        className="flex h-full w-full items-end bg-gradient-to-br from-[#0D2137] via-[#0D223F] to-[#0E6B67]/70 p-3"
      >
        <span className="rounded bg-white/10 px-2 py-1 text-[10px] font-medium tracking-wide text-white/70">
          PLACEHOLDER · replace: {item.placeholder}
        </span>
      </div>
    )}
  </div>
)

const IconBadge = ({ icon: Icon }) => (
  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0F2EF] text-[#0E6B67]">
    <Icon className="h-5 w-5" aria-hidden="true" />
  </span>
)

const cardBase =
  'group relative overflow-hidden border border-[#0D223F]/10 bg-white shadow-[0_1px_2px_rgba(13,34,63,0.05)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#00BFA5] hover:shadow-[0_10px_28px_-14px_rgba(13,34,63,0.28)]'

const Info = () => {
  const infoRef = useRef(null)

  usePageAnimations(
    ({ gsap, mm, tokens }) => {
      mm.add(tokens.breakpoints.motionAllowed, () => {
        const root = infoRef.current
        if (!root) return
        const q = (sel) => root.querySelector(sel)
        const qa = (sel) => gsap.utils.toArray(root.querySelectorAll(sel))
        const ease = tokens.ease.smooth

        /* 1 · Intro: eyebrow, heading, wave underline draws, description */
        const intro = gsap.timeline({
          defaults: { ease },
          scrollTrigger: { trigger: q('[data-cc-intro]'), start: 'top 85%', once: true },
        })
        intro.from(q('[data-cc-eyebrow]'), { opacity: 0, x: -12, duration: 0.5 })
        intro.from(q('[data-cc-heading]'), { opacity: 0, y: 26, duration: 0.8 }, '-=0.25')
        qa('[data-marine-line] path').forEach((path) => {
          const len = path.getTotalLength?.()
          if (!len) return
          intro.fromTo(
            path,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 0.9, clearProps: 'strokeDasharray,strokeDashoffset' },
            '-=0.35'
          )
        })
        intro.from(q('[data-cc-desc]'), { opacity: 0, y: 16, duration: 0.7 }, '-=0.5')

        /* 2 · Feature card: image reveals, then text */
        const feature = gsap.timeline({
          defaults: { ease },
          scrollTrigger: { trigger: q('[data-cc-feature]'), start: 'top 78%', once: true },
        })
        feature
          .fromTo(
            q('[data-cc-feature-media]'),
            { clipPath: 'inset(0 0 100% 0)' },
            { clipPath: 'inset(0 0 0% 0)', duration: 1.1, clearProps: 'clipPath' }
          )
          .from(
            q('[data-cc-feature-media] img'),
            { scale: 1.12, duration: 1.4, clearProps: 'transform' },
            0
          )
          .from(
            qa('[data-cc-feature-text] > *'),
            { opacity: 0, y: 18, duration: 0.7, stagger: 0.1, clearProps: 'opacity,transform' },
            '-=0.55'
          )

        /* 3 · Supporting cards: restrained staggered reveal */
        gsap.from(qa('[data-cc-card]'), {
          opacity: 0,
          y: 28,
          duration: 0.8,
          ease,
          stagger: 0.14,
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: q('[data-cc-grid]'), start: 'top 70%', once: true },
        })
      })
    },
    { scope: infoRef }
  )

  const { sourcing, export: exp, traceability, distribution } = COMMITMENTS

  return (
    <div ref={infoRef}>
      {/* CORE COMMITMENTS — editorial, photography-led */}
      <section
        aria-labelledby="core-commitments-title"
        className="relative overflow-hidden bg-[#E0F2EF] px-5 py-16 sm:px-10 lg:px-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          {/* Intro (left-aligned) */}
          <div data-cc-intro className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p
                data-cc-eyebrow
                className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-[#0E6B67]"
              >
                <span className="h-px w-8 bg-[#00BFA5]" aria-hidden="true" />
                WHAT DEFINES US
              </p>
              <h2
                id="core-commitments-title"
                data-cc-heading
                className="mt-4 font-cairo-bold text-4xl font-bold leading-[1.05] text-[#0D223F] sm:text-5xl"
              >
                OUR CORE COMMITMENTS
              </h2>
              <div data-marine-line className="mt-3">
                <MarineLineAccent color="#00BFA5" />
              </div>
            </div>
            <p
              data-cc-desc
              className="max-w-md text-sm font-medium leading-relaxed text-[#445869] sm:text-base lg:col-span-5 lg:justify-self-end lg:pb-1"
            >
              Building trust through consistent craftsmanship, uncompromised safety, and clear communication.
            </p>
          </div>

          {/* Asymmetric grid */}
          <div
            data-cc-grid
            className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6"
          >
            {/* FEATURE — Sustainable Sourcing */}
            <article
              data-cc-feature
              className="group relative min-h-[26rem] overflow-hidden rounded-2xl bg-[#0D2137] shadow-[0_18px_40px_-22px_rgba(13,34,63,0.55)] sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:min-h-[34rem]"
            >
              <Media
                data-cc-feature-media
                item={sourcing}
                className="absolute inset-0 h-full w-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0D2137] via-[#0D2137]/55 to-transparent"
                aria-hidden="true"
              />
              <div
                data-cc-feature-text
                className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-6 sm:p-8"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1FC7B5]/60 bg-[#0D2137]/40 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1FC7B5] backdrop-blur-sm">
                  <sourcing.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {sourcing.label.toUpperCase()}
                </span>
                <h3 className="font-cairo-bold text-2xl font-bold text-white sm:text-3xl">
                  {sourcing.title}
                </h3>
                <span className="h-0.5 w-10 bg-[#00BFA5]" aria-hidden="true" />
                <p className="max-w-md text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                  {sourcing.description}
                </p>
              </div>
            </article>

            {/* EXPORT — wide horizontal card */}
            <article
              data-cc-card
              className={`${cardBase} rounded-xl sm:col-span-2 sm:flex lg:col-span-6`}
            >
              <Media item={exp} className="h-48 sm:h-auto sm:w-2/5 sm:shrink-0" />
              <div className="flex flex-1 flex-col justify-center gap-3 p-6">
                <IconBadge icon={exp.icon} />
                <h3 className="font-cairo-bold text-lg font-bold text-[#0D223F]">{exp.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-[#445869]">
                  {exp.description}
                </p>
              </div>
            </article>

            {/* TRACEABILITY — image on top */}
            <article data-cc-card className={`${cardBase} flex flex-col rounded-xl lg:col-span-3`}>
              <Media item={traceability} className="aspect-[4/3] w-full lg:aspect-auto lg:h-40" />
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <IconBadge icon={traceability.icon} />
                <h3 className="font-cairo-bold text-base font-bold text-[#0D223F]">
                  {traceability.title}
                </h3>
                <p className="text-xs font-medium leading-relaxed text-[#445869]">
                  {traceability.description}
                </p>
              </div>
            </article>

            {/* DISTRIBUTION — image at bottom */}
            <article data-cc-card className={`${cardBase} flex flex-col rounded-xl lg:col-span-3`}>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <IconBadge icon={distribution.icon} />
                <h3 className="font-cairo-bold text-base font-bold text-[#0D223F]">
                  {distribution.title}
                </h3>
                <p className="text-xs font-medium leading-relaxed text-[#445869]">
                  {distribution.description}
                </p>
              </div>
              <Media
                item={distribution}
                className="aspect-[16/9] w-full lg:aspect-auto lg:h-36"
              />
            </article>
          </div>
        </div>
      </section>

      {/* QUALITY & RESPONSIBILITY EDITORIAL SPLIT */}
      <section className="relative bg-white px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left: Authentic Company Imagery & Editorial Story */}
            <div className="lg:col-span-7">
              <ScrollReveal y={24}>

                <h2 className="mt-3 font-cairo-bold text-2xl font-bold leading-tight text-[#0D223F] sm:text-4xl">
                  Confidence starts with clear, verified information
                </h2>

                <p className="mt-4 text-sm font-medium leading-relaxed text-[#445869] sm:text-base">
                  Review our quality control protocols, processing capabilities, and available documentation before finalizing your import specifications.
                </p>
              </ScrollReveal>

              {/* Editorial Photo with Clip Reveal & Subtle Parallax */}
              <ScrollReveal clip clipDirection="up" y={18} delay={0.12}>
                <div className="group relative mt-6 overflow-hidden rounded-2xl border border-[#0D223F]/10 shadow-lg">
                  <ParallaxImage yPercent={7} scale={1.1} className="h-[300px] w-full sm:h-[360px]">
                    <img
                      src={QualityHome}
                      alt="Sakou Food tuna production and quality control"
                      loading="lazy"
                      onLoad={refreshScrollTrigger}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </ParallaxImage>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D223F]/80 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#00BFA5]">
                      Authentic Production Facility
                    </p>
                    <p className="text-sm font-medium text-white/90">
                      Standardized canning lines operating under temperature-controlled hygiene standards.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Specifications & Certification Commitment */}
            <div className="lg:col-span-5">
              <ScrollReveal y={28} delay={0.16}>
                <div className="flex flex-col gap-6 rounded-2xl border border-[#0D223F]/10 bg-[#F9FBFA] p-6 shadow-sm sm:p-8">
                  <div>
                    <h3 className="font-cairo-bold text-xl font-bold text-[#0D223F]">
                      Standards & Certifications
                    </h3>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#445869]">
                      Documentation is provided with each commercial batch to ensure full import compliance across destination customs.
                    </p>
                  </div>

                  <StaggerReveal stagger={0.1} y={16} delay={0.1} className="flex flex-col gap-3">
                    <div className="flex items-start gap-3 rounded-xl border border-[#0D223F]/5 bg-white p-3.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00BFA5]" />
                      <div>
                        <h4 className="font-cairo-bold text-xs font-bold text-[#0D223F]">
                          HACCP Compliance
                        </h4>
                        <p className="text-xs text-[#445869]">
                          Comprehensive hazard analysis and critical control points implemented.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-[#0D223F]/5 bg-white p-3.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00BFA5]" />
                      <div>
                        <h4 className="font-cairo-bold text-xs font-bold text-[#0D223F]">
                          Veterinary & Sanitary Certificates
                        </h4>
                        <p className="text-xs text-[#445869]">
                          Official health certificates issued by competent national authorities.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-[#0D223F]/5 bg-white p-3.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00BFA5]" />
                      <div>
                        <h4 className="font-cairo-bold text-xs font-bold text-[#0D223F]">
                          Certificate of Origin & Catch Records
                        </h4>
                        <p className="text-xs text-[#445869]">
                          Verified documentation supplied upon formal purchase order agreement.
                        </p>
                      </div>
                    </div>
                  </StaggerReveal>

                  <Link
                    to="/WhoWeAre"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E6B67] px-6 py-3 font-cairo-bold text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#0D223F]"
                  >
                    <span>Read Company Overview</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default Info