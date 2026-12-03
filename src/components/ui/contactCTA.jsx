import { Link } from 'react-router-dom'
import ScrollReveal from '../animations/ScrollReveal'
import { MarineLineAccent } from './OceanWave'

/* PLACEHOLDER TARGETS
   - catalogueUrl: path to the catalogue PDF (e.g. '/files/sakou-catalogue.pdf').
     Leave empty until the PDF exists: the button is then shown as unavailable.
   - contactTo: your real contact route (e.g. '/Contact' or '/Home#contact'). */
const ContactCTA = ({
  eyebrow = 'For professional buyers',
  title = 'Let’s discuss your product requirements',
  text = 'Tell us the product, expected volume and delivery destination. Our commercial team can confirm availability, pricing schedules, and the appropriate product specifications.',
  catalogueUrl = '',
  contactTo = '/Home#contact',
  note = 'Verified commercial catalogue PDF to be supplied upon request',
}) => {
  const hasCatalogue = Boolean(catalogueUrl)

  const primary =
    'inline-flex items-center justify-center rounded-xl bg-[#1FC7B5] px-7 py-3.5 font-cairo-bold text-sm font-bold text-[#0D223F] shadow-lg shadow-[#1FC7B5]/20 transition-all duration-300'

  return (
    <section id='contact-cta' className='relative overflow-hidden bg-[#0D223F] px-5 py-16 sm:px-10 lg:px-20 lg:py-20'>
      {/* Subtle ambient oceanic lights */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#00BFA5]/15 blur-3xl'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#0E6B67]/30 blur-3xl'
      />

      <div className='relative mx-auto max-w-6xl'>
        <ScrollReveal>
          <div className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5'>
            <span className='h-2 w-2 rounded-full bg-[#1FC7B5]' />
            <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#1FC7B5]'>
              {eyebrow}
            </span>
          </div>

          <h2 className='mt-4 font-cairo-bold text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl'>
            {title}
          </h2>

          <div className='mt-3'>
            <MarineLineAccent color='#1FC7B5' />
          </div>

          <p className='mt-4 max-w-3xl text-sm font-medium leading-relaxed text-white/80 sm:text-base'>
            {text}
          </p>

          <div className='mt-8 flex flex-col gap-3 sm:flex-row sm:items-center'>
            {hasCatalogue ? (
              <a
                href={catalogueUrl}
                download
                className={`${primary} hover:-translate-y-0.5 hover:brightness-110 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
              >
                Download Commercial Catalogue
              </a>
            ) : (
              <button
                type='button'
                aria-disabled='true'
                title='Catalogue PDF to be supplied'
                onClick={(e) => e.preventDefault()}
                className={`${primary} cursor-not-allowed opacity-75`}
              >
                Download Catalogue (PDF)
              </button>
            )}

            <Link
              to={contactTo}
              className='inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/5 px-7 py-3.5 font-cairo-bold text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1FC7B5] hover:bg-white hover:text-[#0D223F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1FC7B5] motion-reduce:transition-none motion-reduce:hover:translate-y-0'
            >
              Contact Commercial Desk
            </Link>
          </div>

          {!hasCatalogue && note && (
            <p className='mt-4 text-xs font-medium text-white/60'>
              Note: {note}
            </p>
          )}
        </ScrollReveal>
      </div>
    </section>
  )
}

export default ContactCTA
