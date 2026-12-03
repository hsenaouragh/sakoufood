import { useEffect, useMemo, useRef, useState } from 'react'
import PRODUCTS from '../data/products'
import ImageWithSkeleton from './ui/ImageWithSkeleton'
import ScrollReveal from './animations/ScrollReveal'
import StaggerReveal from './animations/StaggerReveal'
import { MarineLineAccent } from './ui/OceanWave'
import { gsap, useGSAP, prefersReducedMotion, refreshScrollTrigger } from '../animations/gsapConfig'

const FAMILIES = ['Tuna', 'Sardines']
const FLAVORS = ['Sunflower oil', 'Tomato', 'Spicy oil', 'Natural', 'Citrus & fine herbs']
const FLAVOR_ITEMS = ['All', ...FLAVORS]

const fieldClass =
  'w-full rounded-xl border border-[#0D3241]/15 bg-white px-4 py-3 text-sm text-[#0D3241] placeholder:text-[#0D3241]/50 outline-none transition focus:border-[#00BFA5] focus:ring-2 focus:ring-[#00BFA5]/20'

/* selectedId       -> id of the product whose specifications are open
   onSelectProduct  -> called with the product when "View specifications" is clicked */
const ProductCatalogue = ({ products = PRODUCTS, selectedId = null, onSelectProduct }) => {
  const [family, setFamily] = useState('All')
  const [flavor, setFlavor] = useState('All')
  const [query, setQuery] = useState('')

  // Flavor dropdown state
  const [menuOpen, setMenuOpen] = useState(false)
  const [highlight, setHighlight] = useState(0)
  const catalogueRef = useRef(null)
  const hasFilteredRef = useRef(false)
  const menuRef = useRef(null)
  const listRef = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (family === 'All' || p.family === family) &&
        (flavor === 'All' || p.flavor === flavor) &&
        (!q || p.name.toLowerCase().includes(q) || String(p.id).includes(q))
    )
  }, [products, family, flavor, query])

  useGSAP(
    () => {
      if (!hasFilteredRef.current) {
        hasFilteredRef.current = true
        return
      }
      if (prefersReducedMotion()) return

      const cards = catalogueRef.current?.querySelectorAll('[data-product-card]')
      if (!cards?.length) return

      gsap.fromTo(
        cards,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      )
    },
    { scope: catalogueRef, dependencies: [family, flavor] }
  )

  useEffect(() => {
    refreshScrollTrigger()
  }, [filtered.length])

  const resetFilters = () => {
    setFamily('All')
    setFlavor('All')
    setQuery('')
  }

  // --- Flavor dropdown behaviour ---
  const openMenu = () => {
    setHighlight(Math.max(FLAVOR_ITEMS.indexOf(flavor), 0))
    setMenuOpen(true)
  }

  const chooseFlavor = (item) => {
    setFlavor(item)
    setMenuOpen(false)
  }

  const onMenuKeyDown = (e) => {
    const last = FLAVOR_ITEMS.length - 1
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (!menuOpen) openMenu()
        else setHighlight((h) => Math.min(h + 1, last))
        break
      case 'ArrowUp':
        e.preventDefault()
        if (!menuOpen) openMenu()
        else setHighlight((h) => Math.max(h - 1, 0))
        break
      case 'Home':
        e.preventDefault()
        if (menuOpen) {
          setHighlight(0)
        }
        break
      case 'End':
        e.preventDefault()
        if (menuOpen) {
          setHighlight(last)
        }
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (menuOpen) chooseFlavor(FLAVOR_ITEMS[highlight])
        else openMenu()
        break
      case 'Escape':
        setMenuOpen(false)
        break
      default:
    }
  }

  // Close the menu when clicking outside
  useEffect(() => {
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  // Keep the highlighted option in view while navigating with the keyboard
  useEffect(() => {
    if (menuOpen) listRef.current?.children[highlight]?.scrollIntoView({ block: 'nearest' })
  }, [highlight, menuOpen])

  return (
    <section ref={catalogueRef} id='products' className='bg-white px-5 py-14 sm:px-10 lg:px-20 lg:py-20'>
      <div className='mx-auto max-w-6xl'>
        
        {/* Header with marine accents */}
        <ScrollReveal immediate y={20}>
          <div className='inline-flex items-center gap-2 rounded-full border border-[#00BFA5]/30 bg-[#E0F2EF] px-4 py-1.5'>
            <span className='h-2 w-2 rounded-full bg-[#00BFA5]' />
            <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#0D223F]'>
              Commercial Catalogue
            </span>
          </div>

          <h1 className='mt-3 font-cairo-bold text-3xl font-bold text-[#0D223F] sm:text-4xl lg:text-5xl'>
            Find the right seafood product
          </h1>

          <div className='mt-2'>
            <MarineLineAccent color='#00BFA5' />
          </div>

          <p className='mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[#445869] sm:text-base'>
            Filter by fish family, recipe flavor, and packaging format. Select any product to inspect comprehensive export specifications, can sizes, and carton configurations.
          </p>
        </ScrollReveal>

        {/* Filters Panel */}
        <ScrollReveal immediate delay={0.1} y={20}>
          <div className='mt-8 rounded-2xl border border-[#0D223F]/10 bg-[#F9FBFA] p-5 sm:p-6 shadow-sm'>
            
            {/* Family tabs */}
            <div className='flex flex-wrap items-center gap-2.5' role='tablist' aria-label='Product family'>
              <span className='mr-2 font-cairo-bold text-xs font-bold uppercase tracking-wider text-[#0D223F]/60'>
                Category:
              </span>
              {['All', ...FAMILIES].map((f) => {
                const active = family === f
                return (
                  <button
                    key={f}
                    type='button'
                    role='tab'
                    aria-selected={active}
                    onClick={() => setFamily(f)}
                    className={`rounded-full px-5 py-2 font-cairo-bold text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                      active
                        ? 'bg-[#0D223F] text-white shadow-md shadow-[#0D223F]/20'
                        : 'border border-[#0D223F]/15 bg-white text-[#0D223F] hover:border-[#00BFA5] hover:text-[#00BFA5]'
                    }`}
                  >
                    {f === 'All' ? 'All products' : f}
                  </button>
                )
              })}
            </div>

            {/* Search + flavor dropdown */}
            <div className='mt-5 grid gap-3 sm:grid-cols-[1fr_260px]'>
              <input
                type='search'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search by product name, species or format...'
                aria-label='Search products'
                className={fieldClass}
              />

              <div ref={menuRef} className='relative'>
                <button
                  type='button'
                  aria-haspopup='listbox'
                  aria-expanded={menuOpen}
                  aria-label='Filter by flavor'
                  onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
                  onKeyDown={onMenuKeyDown}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-white px-4 py-3 text-left text-sm text-[#0D223F] outline-none transition ${
                    menuOpen
                      ? 'border-[#00BFA5] ring-2 ring-[#00BFA5]/20'
                      : 'border-[#0D3241]/15 hover:border-[#00BFA5]'
                  }`}
                >
                  <span className='truncate'>
                    <span className='text-[#0D3241]/60 font-medium'>Flavor: </span>
                    <span className={flavor === 'All' ? 'font-medium' : 'font-cairo-bold font-bold text-[#0D223F]'}>
                      {flavor}
                    </span>
                  </span>
                  <svg
                    viewBox='0 0 20 20'
                    className={`h-4 w-4 shrink-0 text-[#0D3241]/60 transition-transform duration-200 ${
                      menuOpen ? 'rotate-180' : ''
                    }`}
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    aria-hidden='true'
                  >
                    <path d='M5 8l5 5 5-5' />
                  </svg>
                </button>

                {menuOpen && (
                  <ul
                    ref={listRef}
                    role='listbox'
                    aria-label='Flavor'
                    className='absolute left-0 right-0 z-20 mt-2 max-h-64 overflow-auto rounded-xl border border-[#0D3241]/10 bg-white p-1.5 shadow-xl'
                  >
                    {FLAVOR_ITEMS.map((item, i) => {
                      const selected = item === flavor
                      return (
                        <li
                          key={item}
                          role='option'
                          aria-selected={selected}
                          onMouseEnter={() => setHighlight(i)}
                          onClick={() => chooseFlavor(item)}
                          className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                            i === highlight ? 'bg-[#00BFA5]/15' : ''
                          } ${selected ? 'font-cairo-bold font-bold text-[#0D223F]' : 'text-[#0D223F]/80'}`}
                        >
                          <span>{item === 'All' ? 'All flavors' : item}</span>
                          {selected && (
                            <svg
                              viewBox='0 0 20 20'
                              className='h-4 w-4 shrink-0 text-[#00BFA5]'
                              fill='none'
                              stroke='currentColor'
                              strokeWidth='2.5'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              aria-hidden='true'
                            >
                              <path d='M4 10.5l4 4 8-9' />
                            </svg>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            </div>

            {/* Status bar */}
            <div className='mt-4 flex items-center justify-between text-xs text-[#0D223F]/60 border-t border-[#0D223F]/5 pt-3'>
              <span className='font-semibold'>
                Displaying {filtered.length} of {products.length} product lines
              </span>
              {(family !== 'All' || flavor !== 'All' || query) && (
                <button
                  type='button'
                  onClick={resetFilters}
                  className='font-bold text-[#00BFA5] hover:underline'
                >
                  Clear all filters
                </button>
              )}
            </div>

          </div>
        </ScrollReveal>

        {/* Product Cards Grid */}
        {filtered.length > 0 ? (
          <StaggerReveal
            stagger={0.09}
            y={24}
            className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
          >
            {filtered.map((p) => {
              const selected = p.id === selectedId
              return (
                <article
                  key={p.id}
                  data-product-card
                  data-selected={selected}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    selected
                      ? '-translate-y-1.5 border-[#0D223F] shadow-2xl ring-2 ring-[#00BFA5]'
                      : 'border-[#0D223F]/10 shadow-sm hover:-translate-y-1 hover:border-[#00BFA5]/60 hover:shadow-xl'
                  }`}
                >
                  {/* Image with Skeleton Loader */}
                  <div className='relative aspect-[16/10] w-full overflow-hidden bg-[#E0F2EF]'>
                    <ImageWithSkeleton
                      src={p.image}
                      alt={p.name}
                      aspectRatio='aspect-[16/10]'
                      imgClassName='transition-transform duration-700 ease-out group-hover:scale-105'
                    />
                    <div className='absolute top-3 left-3 z-10'>
                      <span className='rounded-full bg-[#0D223F]/85 px-3 py-1 font-cairo-bold text-[11px] font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-sm'>
                        {p.family}
                      </span>
                    </div>
                    <div className='absolute right-3 bottom-3 z-10'>
                      <span className='rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D223F] shadow-sm backdrop-blur-sm'>
                        {p.flavor}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className='flex flex-1 flex-col justify-between p-5 sm:p-6'>
                    <div>
                      <h3 className='font-cairo-bold text-lg font-bold text-[#0D223F] transition-colors group-hover:text-[#00BFA5]'>
                        {p.name}
                      </h3>

                      <p className='mt-2 line-clamp-2 text-xs font-medium leading-relaxed text-[#445869]'>
                        {p.description}
                      </p>

                      <dl className='mt-4 divide-y divide-[#0D223F]/5 rounded-xl bg-[#F9FBFA] p-3 text-xs'>
                        <div className='flex justify-between py-1.5'>
                          <dt className='text-[#445869]'>Pack Format</dt>
                          <dd className='font-semibold text-[#0D223F]'>{p.packSize}</dd>
                        </div>
                        <div className='flex justify-between py-1.5'>
                          <dt className='text-[#445869]'>Packaging</dt>
                          <dd className='font-semibold text-[#0D223F]'>{p.packaging?.type || 'Metal can'}</dd>
                        </div>
                      </dl>
                    </div>

                    <button
                      type='button'
                      aria-pressed={selected}
                      onClick={() => onSelectProduct?.(p)}
                      className={`mt-5 w-full rounded-xl py-3 font-cairo-bold text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                        selected
                          ? 'bg-[#0D223F] text-white shadow-md'
                          : 'border border-[#0D223F] text-[#0D223F] hover:bg-[#0D223F] hover:text-white'
                      }`}
                    >
                      {selected ? 'Specifications Selected' : 'View Specifications'}
                    </button>
                  </div>
                </article>
              )
            })}
          </StaggerReveal>
        ) : (
          <div className='mt-8 rounded-2xl border border-dashed border-[#0D223F]/20 p-12 text-center bg-[#F9FBFA]'>
            <p className='font-cairo-bold text-base font-bold text-[#0D223F]'>No products match these filters.</p>
            <p className='mt-1 text-xs text-[#445869]'>Try adjusting your search query or category filters.</p>
            <button
              type='button'
              onClick={resetFilters}
              className='mt-4 rounded-full bg-[#00BFA5] px-6 py-2 font-cairo-bold text-xs font-bold text-[#0D223F] shadow-sm hover:brightness-110'
            >
              Reset all filters
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default ProductCatalogue
