import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2, Building } from 'lucide-react'
import ScrollReveal from './animations/ScrollReveal'
import StaggerReveal from './animations/StaggerReveal'
import { MarineLineAccent } from './ui/OceanWave'

const initialForm = {
  company: '',
  phone: '',
  email: '',
  details: '',
}

const inputClass =
  'w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition duration-200 focus:border-[#1FC7B5] focus:bg-white/[0.12] focus:ring-2 focus:ring-[#1FC7B5]/30'

const labelClass = 'font-cairo-bold text-xs font-semibold uppercase tracking-wider text-white/80'

const Contact = () => {
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (sent) setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      console.log('B2B inquiry submitted:', form)
      setForm(initialForm)
      setSent(true)
      setIsSubmitting(false)
    }, 400)
  }

  return (
    <section id='contact' className='relative overflow-hidden bg-[#0d2137] px-5 py-16 sm:px-10 lg:px-20 lg:py-24'>
      {/* Ambient background glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#00BFA5]/10 blur-3xl'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -left-20 bottom-10 h-80 w-80 rounded-full bg-[#0E6B67]/20 blur-3xl'
      />

      <div className='relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-16'>
        
        {/* Left Column: Introduction & Direct Business Channels */}
        <div className='flex flex-col gap-8 lg:col-span-5'>
          <ScrollReveal y={24}>
            <div className='flex flex-col gap-4'>
              <div className='inline-flex items-center gap-2 rounded-full border border-[#1FC7B5]/30 bg-white/5 px-4 py-1.5 w-fit'>
                <span className='h-2 w-2 rounded-full bg-[#1FC7B5]' />
                <span className='font-cairo-bold text-xs font-bold uppercase tracking-[0.18em] text-[#1FC7B5]'>
                  Commercial Inquiries
                </span>
              </div>

              <h2 className='font-cairo-bold text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl'>
                Let’s discuss your product requirements.
              </h2>
              
              <MarineLineAccent color="#1FC7B5" />

              <p className='text-sm leading-relaxed text-white/75 sm:text-base'>
                Connect with our commercial export desk to verify volume pricing, container specifications, and seasonal harvest availability.
              </p>
            </div>
          </ScrollReveal>

          {/* Direct Contact Cards */}
          <StaggerReveal stagger={0.1} y={18} className='flex flex-col gap-3'>
            <a
              href='mailto:info@sakoufood.com'
              className='group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-200 hover:border-[#1FC7B5] hover:bg-white/[0.08]'
            >
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#1FC7B5] transition-transform duration-200 group-hover:scale-110'>
                <Mail className='h-5 w-5' />
              </div>
              <div>
                <p className='text-xs font-medium text-white/50'>Email Commercial Desk</p>
                <p className='font-semibold text-white group-hover:text-[#1FC7B5]'>
                  info@sakoufood.com
                </p>
              </div>
            </a>

            <div className='flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#1FC7B5]'>
                <Phone className='h-5 w-5' />
              </div>
              <div>
                <p className='text-xs font-medium text-white/50'>Direct Phone</p>
                <p className='font-semibold text-white'>[ To confirm with sales desk ]</p>
              </div>
            </div>

            <div className='flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#1FC7B5]'>
                <MapPin className='h-5 w-5' />
              </div>
              <div>
                <p className='text-xs font-medium text-white/50'>Headquarters &amp; Processing</p>
                <p className='font-semibold text-white'>[ Registered facility address to confirm ]</p>
              </div>
            </div>
          </StaggerReveal>
        </div>

        {/* Right Column: High-End B2B Inquiry Form */}
        <div className='lg:col-span-7'>
          <ScrollReveal delay={0.14} y={26}>
            <form
              onSubmit={handleSubmit}
              className='flex w-full flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-md sm:p-10'
            >
              <div className='flex items-center justify-between border-b border-white/10 pb-4'>
                <div className='flex items-center gap-2'>
                  <Building className='h-5 w-5 text-[#1FC7B5]' />
                  <h3 className='font-cairo-bold text-lg font-bold text-white sm:text-xl'>
                    B2B Commercial Inquiry
                  </h3>
                </div>
                <span className='text-xs font-semibold text-white/50'>Export Desk</span>
              </div>

              <div className='flex flex-col gap-1.5'>
                <label htmlFor='company' className={labelClass}>
                  Company / Organization Name <span className='text-[#1FC7B5]'>*</span>
                </label>
                <input
                  id='company'
                  name='company'
                  type='text'
                  required
                  value={form.company}
                  onChange={handleChange}
                  placeholder='e.g., Global Foods Distribution Corp.'
                  className={inputClass}
                />
              </div>

              <div className='grid gap-5 sm:grid-cols-2'>
                <div className='flex flex-col gap-1.5'>
                  <label htmlFor='phone' className={labelClass}>
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id='phone'
                    name='phone'
                    type='tel'
                    value={form.phone}
                    onChange={handleChange}
                    placeholder='+1 (555) 000-0000'
                    className={inputClass}
                  />
                </div>
                <div className='flex flex-col gap-1.5'>
                  <label htmlFor='email' className={labelClass}>
                    Business Email Address <span className='text-[#1FC7B5]'>*</span>
                  </label>
                  <input
                    id='email'
                    name='email'
                    type='email'
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder='buyer@company.com'
                    className={inputClass}
                  />
                </div>
              </div>

              <div className='flex flex-col gap-1.5'>
                <label htmlFor='details' className={labelClass}>
                  Product, Expected Volumes &amp; Destination Market <span className='text-[#1FC7B5]'>*</span>
                </label>
                <textarea
                  id='details'
                  name='details'
                  rows={4}
                  required
                  value={form.details}
                  onChange={handleChange}
                  placeholder='Please specify desired product line (tuna/sardines), can format, monthly container estimates, and destination discharge port...'
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type='submit'
                disabled={isSubmitting}
                className='mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1FC7B5] py-4 font-cairo-bold text-sm font-bold text-[#0D3241] shadow-lg shadow-[#1FC7B5]/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.99] disabled:opacity-70'
              >
                {isSubmitting ? (
                  <span>Sending inquiry...</span>
                ) : (
                  <>
                    <span>Submit Commercial Inquiry</span>
                    <Send className='h-4 w-4' />
                  </>
                )}
              </button>

              {sent && (
                <div
                  role='status'
                  className='flex items-center gap-3 rounded-xl border border-[#1FC7B5]/30 bg-[#1FC7B5]/15 p-4 text-[#1FC7B5]'
                >
                  <CheckCircle2 className='h-5 w-5 shrink-0' />
                  <p className='text-sm font-medium'>
                    Thank you. We have received your inquiry and our export team will contact you shortly.
                  </p>
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>

      </div>
    </section>
  )
}

export default Contact
