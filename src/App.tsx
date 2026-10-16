import './App.css'
import { Navbar } from './components/section-main/navbar/Navbar'
import { Hero } from './components/section-main/hero/Hero'

function App() {
  return (
    <div className="relative h-screen w-screen bg-[var(--background)]">
      <Navbar />
      < Hero />
    </div>
  )
}

export default App
