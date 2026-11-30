import { Link } from 'react-router-dom'
import { Star, Award, ShieldCheck, Truck, ArrowRight, CheckCircle2 } from 'lucide-react'
import QualityHome from '../assets/quality-home.jpeg'
import ScrollReveal from './ui/ScrollReveal'
import { MarineLineAccent } from './ui/OceanWave'

const PILLARS = [
  {
    icon: Star,
    title: 'SUSTAINABLE SOURCING',
    description:
      'Direct partnerships with certified ocean vessels ensuring responsibly harvested, premium-grade catch.',
  },
  {
    icon: Award,
    title: 'EXPORT STANDARDS',
    description:
      'Rigorous canning, hermetic sealing, and lab testing meeting strict international food safety criteria.',
  },
  {
    icon: ShieldCheck,
    title: 'BATCH TRACEABILITY',
    description:
      'End-to-end provenance tracking from catch coordinates to packaged carton for complete transparency.',
  },
  {
    icon: Truck,
    title: 'GLOBAL DISTRIBUTION',
    description:
      'Reliable maritime shipping and cold chain logistics serving food service and retail partners worldwide.',
  },
]

const Info = () => {
  return (
    <>
      {/* WHO WE ARE - PILLARS SECTION */}
      <section className="relative bg-[#E0F2EF] px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          
          <ScrollReveal>
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00BFA5]/40 bg-white px-5 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#00BFA5]" />
                <span className="font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0D223F]">
                  Who We Are
                </span>
              </div>

              <h2 className="mt-4 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl">
                OUR CORE COMMITMENTS
              </h2>
              <div className="mt-2 flex items-center justify-center">
                <MarineLineAccent color="#00BFA5" />
              </div>
              <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-[#445869] sm:text-base">
                Building trust through consistent craftsmanship, uncompromised safety, and clear communication.
              </p>
            </div>
          </ScrollReveal>

          {/* CARDS GRID */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, idx) => {
              const Icon = p.icon
              return (
                <ScrollReveal key={p.title} delay={idx * 100} yOffset={20}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#0D223F]/8 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00BFA5] hover:shadow-md">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F2EF] text-[#00BFA5] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>

                      <h3 className="mt-5 font-cairo-bold text-base font-bold text-[#0D223F]">
                        {p.title}
                      </h3>

                      <p className="mt-2 text-xs font-medium leading-relaxed text-[#445869]">
                        {p.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center text-xs font-bold text-[#0E6B67] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span>Learn more</span>
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

        </div>
      </section>

      {/* QUALITY & RESPONSIBILITY EDITORIAL SPLIT */}
      <section className="relative bg-white px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left: Authentic Company Imagery & Editorial Story */}
            <div className="lg:col-span-7">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0E6B67]/20 bg-[#E0F2EF] px-4 py-1">
                  <span className="font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#0E6B67]">
                    Quality & Responsibility
                  </span>
                </div>

                <h2 className="mt-3 font-cairo-bold text-2xl font-bold leading-tight text-[#0D223F] sm:text-4xl">
                  Confidence starts with clear, verified information
                </h2>

                <p className="mt-4 text-sm font-medium leading-relaxed text-[#445869] sm:text-base">
                  Review our quality control protocols, processing capabilities, and available documentation before finalizing your import specifications.
                </p>

                {/* Photo with Frame */}
                <div className="group relative mt-6 overflow-hidden rounded-2xl border border-[#0D223F]/10 shadow-lg">
                  <img
                    src={QualityHome}
                    alt="Sakou Food tuna production and quality control"
                    loading="lazy"
                    className="h-[300px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[360px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D223F]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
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
              <ScrollReveal delay={200}>
                <div className="flex flex-col gap-6 rounded-2xl border border-[#0D223F]/10 bg-[#F9FBFA] p-6 shadow-sm sm:p-8">
                  <div>
                    <h3 className="font-cairo-bold text-xl font-bold text-[#0D223F]">
                      Standards & Certifications
                    </h3>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#445869]">
                      Documentation is provided with each commercial batch to ensure full import compliance across destination customs.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3 rounded-xl bg-white p-3.5 border border-[#0D223F]/5">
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

                    <div className="flex items-start gap-3 rounded-xl bg-white p-3.5 border border-[#0D223F]/5">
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

                    <div className="flex items-start gap-3 rounded-xl bg-white p-3.5 border border-[#0D223F]/5">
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
                  </div>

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
    </>
  )
}

export default Info
