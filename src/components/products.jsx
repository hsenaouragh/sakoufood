import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, prefersReducedMotion, ANIMATION_TOKENS } from '../animations/gsapConfig'
import DepthCarousel from './ui/DepthCarousel'
import ScrollReveal from './animations/ScrollReveal'
import { MarineLineAccent, OceanWave } from './ui/OceanWave'
import PRODUCTS from '../data/products'

const Products = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const infoRef = useRef(null)
  const isFirstRender = useRef(true)
  const activeProduct = PRODUCTS[activeIndex] || PRODUCTS[0]

  // Prepare items for DepthCarousel
  const carouselItems = PRODUCTS.map((p) => ({
    image: p.image,
    alt: p.name,
    name: p.name,
    description: p.description,
  }))

  // Fade/slide the text in whenever the focused product changes (skip initial mount)
  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false
        return
      }
      if (!infoRef.current || prefersReducedMotion()) return

      gsap.fromTo(
        infoRef.current,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: ANIMATION_TOKENS.duration.fast,
          ease: ANIMATION_TOKENS.ease.smooth,
          clearProps: 'transform,opacity',
        }
      )
    },
    { scope: sectionRef, dependencies: [activeIndex] }
  )

  return (
    <section ref={sectionRef} id="products" className="relative bg-white pt-16 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal y={24}>
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00BFA5]/30 bg-[#E0F2EF] px-5 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#00BFA5]" />
              <span className="font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0D223F]">
                Our Products
              </span>
            </div>

            <h2 className="mt-4 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl">
              SELECTED SEAFOOD RANGE
            </h2>
            <div className="mt-2 flex items-center justify-center">
              <MarineLineAccent color="#00BFA5" />
            </div>
            <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-[#445869] sm:text-base">
              Explore our premium wild-caught tuna and sardine lines, processed under rigorous international quality and hygiene standards.
            </p>
          </div>
        </ScrollReveal>

        {/* Carousel & Featured Product Details */}
        <ScrollReveal delay={0.14} y={28} scale={0.985} className="mt-12 w-full">
          <div className="flex flex-col items-center justify-center gap-8 rounded-3xl border border-[#0D223F]/5 bg-[#F9FBFA] p-6 shadow-sm sm:p-10 lg:flex-row lg:items-center lg:gap-14">
            
            {/* Carousel Side */}
            <div className="relative flex h-[420px] w-full max-w-[340px] sm:h-[460px] sm:max-w-[420px] lg:w-[48%] items-center justify-center">
              <DepthCarousel
                items={carouselItems}
                onChange={(index) => setActiveIndex(index)}
                depth={200}
                spread={80}
                tilt={20}
                tiltDirection="right"
                perspective={1200}
                visibleCards={4}
                falloff={0.2}
                blur={4}
                autoplay
                loop
                cardWidth={280}
                cardHeight={360}
                radius={20}
                tint="#0D223F"
                duration={650}
                ease="power3.out"
                autoplayDelay={3600}
                showControls
                showIndicators
              />
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-[#0D223F]/10 lg:h-72 lg:w-px" />

            {/* Product Details Side */}
            <div className="flex w-full flex-col justify-center lg:w-[48%]">
              <div ref={infoRef} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-cairo-bold text-xs font-bold tracking-widest text-[#00BFA5] uppercase">
                    {activeProduct.family} · {activeProduct.flavor}
                  </span>
                  <span className="text-xs font-semibold text-[#445869]/50">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(PRODUCTS.length).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-cairo-bold text-2xl font-bold text-[#0D223F] sm:text-3xl">
                  {activeProduct.name}
                </h3>

                <p className="text-sm font-medium leading-relaxed text-[#445869] sm:text-base">
                  {activeProduct.description}
                </p>

                {/* Quick Spec Highlights */}
                <div className="mt-2 grid grid-cols-2 gap-3 rounded-xl border border-[#0D223F]/10 bg-white p-4 text-xs">
                  <div>
                    <span className="font-semibold text-[#0E6B67]">Pack Size:</span>
                    <p className="mt-0.5 text-[#445869]">{activeProduct.packSize}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-[#0E6B67]">Packaging:</span>
                    <p className="mt-0.5 text-[#445869]">{activeProduct.packaging?.type || 'Metal can'}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <Link
                    to="/Products"
                    className="inline-flex items-center justify-center rounded-lg bg-[#0D223F] px-6 py-3 font-cairo-bold text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00BFA5] hover:text-[#0D223F]"
                  >
                    View Specifications
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </ScrollReveal>

        {/* Global CTA */}
        <ScrollReveal delay={0.2} y={20} className="mt-12">
          <Link
            to="/Products"
            className="group inline-flex items-center justify-center gap-3 rounded-full border-2 border-[#0D223F] bg-white px-8 py-3.5 font-cairo-bold text-sm font-bold text-[#0D223F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D223F] hover:text-white"
          >
            <span>Explore Complete Catalogue</span>
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </ScrollReveal>

      </div>

      {/* Wave transition into pale mint info section */}
      <div className="absolute bottom-0 left-0 right-0">
        <OceanWave fill="#E0F2EF" height="h-8 sm:h-12" />
      </div>
    </section>
  )
}

export default Products
