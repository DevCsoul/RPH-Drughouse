import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Branches from '../components/Branches'
import Services from '../components/Services'
import NewsAndTips from '../components/NewsAndTips'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Branches />
        <Services />
        <NewsAndTips />
      </main>
    </div>
  )
}
