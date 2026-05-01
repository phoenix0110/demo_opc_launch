import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import ResultPreview from './components/ResultPreview'
import WhyThisExists from './components/WhyThisExists'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <WhyThisExists />
        <ResultPreview />
        <FAQ />
        <FinalCTA />
      </main>
      <footer className="border-t border-border py-8 text-center text-xs text-muted">
        &copy; {new Date().getFullYear()} OPC Launch. Built for solo builders.
      </footer>
    </div>
  )
}
