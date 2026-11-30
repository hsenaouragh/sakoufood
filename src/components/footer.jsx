import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/sakou-logo.png'

const explore = [
  { label: 'Home', path: '/Home' },
  { label: 'Our Products', path: '/Products' },
  { label: 'Who We Are', path: '/WhoWeAre' },
  { label: 'Growth Statistics', path: '/GrowthStatistics' },
]

const resources = [
  { label: 'Product Catalogue', path: '/Products' },
  { label: 'Quality & Sourcing', path: '/WhoWeAre' },
  { label: 'Production Timeline', path: '/WhoWeAre#our-journey' },
]

const languages = [
  { label: 'Français', code: 'fr' },
  { label: 'English', code: 'en' },
  { label: 'العربية', code: 'ar' },
]

const linkClass = 'text-sm text-white/70 transition duration-200 hover:text-[#1FC7B5]'
const headingClass = 'mb-4 font-cairo-bold text-xs font-bold uppercase tracking-[0.16em] text-[#1FC7B5]'

const Footer = () => {
  return (
    <footer className='border-t border-white/10 bg-[#0d2137] px-5 pt-16 sm:px-10 lg:px-20'>
      <div className='mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4'>
        
        {/* Brand Column */}
        <div className='flex flex-col gap-4'>
          <Link to="/Home" className='group flex items-center gap-3 w-fit'>
            <img
              src={Logo}
              alt='Sakou Food logo'
              className='h-16 w-16 rounded-full object-contain transition-transform duration-300 group-hover:scale-105'
            />
            <span className='font-cairo-bold text-xl font-bold tracking-wide text-white'>
              SAKOU FOOD
            </span>
          </Link>
          <p className='max-w-[240px] text-xs font-medium leading-relaxed text-white/70'>
            Supplying international seafood distributors, supermarkets and culinary professionals with high-grade canned tuna and sardines.
          </p>
        </div>

        {/* Explore Links */}
        <nav aria-label='Explore'>
          <h4 className={headingClass}>Explore</h4>
          <ul className='flex flex-col gap-2.5 font-cairo-bold'>
            {explore.map((l) => (
              <li key={l.label}>
                <Link to={l.path} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Resources Links */}
        <nav aria-label='Resources'>
          <h4 className={headingClass}>Resources</h4>
          <ul className='flex flex-col gap-2.5 font-cairo-bold'>
            {resources.map((l) => (
              <li key={l.label}>
                <Link to={l.path} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Commercial Contact & Languages */}
        <div>
          <h4 className={headingClass}>Export Contact</h4>
          <a
            href='mailto:info@sakoufood.com'
            className='font-semibold text-white transition hover:text-[#1FC7B5]'
          >
            info@sakoufood.com
          </a>
          <p className='mt-2 text-xs text-white/60'>
            General &amp; commercial inquiries answered within 24 hours.
          </p>

          <div className='mt-5 flex flex-wrap items-center gap-x-3 text-xs text-white/70'>
            {languages.map((l, i) => (
              <Fragment key={l.code}>
                {i > 0 && <span aria-hidden='true' className='text-white/30'>·</span>}
                <button
                  type='button'
                  lang={l.code}
                  className='transition hover:text-[#1FC7B5]'
                >
                  {l.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className='mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row'>
        <p className='text-xs text-white/50'>
          © {new Date().getFullYear()} Sakou Food. All rights reserved. Premium Seafood Export.
        </p>
        <div className='flex items-center gap-6 text-xs text-white/50'>
          <span>HACCP Standards</span>
          <span>Controlled Cold Chain</span>
          <span>Sustainable Sourcing</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
