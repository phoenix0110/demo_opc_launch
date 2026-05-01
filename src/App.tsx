import FAQ from './components/FAQ'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <FAQ />
      </main>
      <footer className="border-t border-border py-8 text-center text-xs text-muted">
        Built for solo builders.
      </footer>
    </div>
  )
}
