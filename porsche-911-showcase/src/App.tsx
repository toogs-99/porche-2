import SmoothScrollProvider from './providers/SmoothScrollProvider'
import SiteHeader from './components/ui/SiteHeader'
import SiteFooter from './components/ui/SiteFooter'
import HeroSection from './sections/HeroSection'
import SpecGrid from './sections/SpecGrid'
import ManifestoSection from './sections/ManifestoSection'
import DetailGallery from './sections/DetailGallery'
import ConfiguratorSection from './sections/ConfiguratorSection'
import ScheduleSection from './sections/ScheduleSection'

export default function App() {
  return (
    <SmoothScrollProvider>
      <SiteHeader />
      <main className="bg-onyx">
        <HeroSection />
        <SpecGrid />
        <ManifestoSection />
        <DetailGallery />
        <ConfiguratorSection />
        <ScheduleSection />
      </main>
      <SiteFooter />
    </SmoothScrollProvider>
  )
}
