import SmoothScroll from './components/SmoothScroll'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import Specs from './sections/Specs'
import TextFillAbout from './sections/TextFillAbout'
import Gallery from './sections/Gallery'
import ConfiguratorTeaser from './sections/ConfiguratorTeaser'
import ParallaxContact from './sections/ParallaxContact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <SmoothScroll>
      <Nav />
      <main className="bg-onyx">
        <Hero />
        <Specs />
        <TextFillAbout />
        <Gallery />
        <ConfiguratorTeaser />
        <ParallaxContact />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
