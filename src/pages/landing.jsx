import Hero from '../components/hero'
import Products from '../components/products'
import Info from '../components/info'
import Growth from '../components/growth'
import NewsLetter from '../components/newsletter'
import HookTrail from '../components/ui/HookTrail'

const Landing = () => {
  return (
    <>
      <Hero />
      <HookTrail>
        <Products />
        <Info />
        <Growth />
      </HookTrail>
      <NewsLetter />
    </>
  )
}

export default Landing