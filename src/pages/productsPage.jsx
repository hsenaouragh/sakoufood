import { useEffect, useRef, useState } from 'react'
import ProductCatalogue from '../components/productsCatalogue'
import ProductSpecs from '../components/productsSpecs'
import ContactCTA from '../components/ui/contactCTA'
import { refreshScrollTrigger } from '../animations/gsapConfig'

const ProductsPage = () => {
  // The selected product is shared: the catalogue highlights its card,
  // the specs panel opens on it, and stepping through products in the
  // panel moves the highlight in the catalogue.
  const [selectedId, setSelectedId] = useState(null)
  const specsRef = useRef(null)

  // Refresh downstream ScrollTrigger positions after the specs panel expands or collapses
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => refreshScrollTrigger())
    const timerId = window.setTimeout(() => refreshScrollTrigger(), 750)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(timerId)
    }
  }, [selectedId])

  const scrollTo = (el) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  const handleSelect = (product) => {
    setSelectedId(product.id)
    // let the panel start opening, then bring it into view
    setTimeout(() => scrollTo(specsRef.current), 120)
  }

  const handleClose = () => {
    setSelectedId(null)
    scrollTo(document.getElementById('products'))
  }

  // "Request information" in the specs panel scrolls to the contact section below
  const handleRequestInfo = () => scrollTo(document.getElementById('contact-cta'))

  return (
    <div>
      <ProductCatalogue selectedId={selectedId} onSelectProduct={handleSelect} />

      <div ref={specsRef}>
        <ProductSpecs
          activeId={selectedId}
          onChange={setSelectedId}
          open={selectedId !== null}
          onClose={handleClose}
          onRequestInfo={handleRequestInfo}
        />
      </div>

      {/* CONTACT / DOWNLOAD CATALOGUE */}
      <ContactCTA
        // catalogueUrl='/files/sakou-catalogue.pdf'  // add once the PDF exists
        // contactTo='/Contact'                       // your real contact route
      />
    </div>
  )
}

export default ProductsPage