import './App.css'
import { Navbar } from './components/section-main/navbar/Navbar'
import { Hero } from './components/section-main/hero/Hero'
import { TrustMarker } from './components/trust-marker/trustMarker'
import { Services } from './components/section-main/services-section/Services'

function App() {
  return (
    <div className="relative h-screen w-screen bg-[var(--background)]">
      <Navbar />
      <Hero />
      <TrustMarker/>
      <Services />
    </div>  
  )
}

export default App
