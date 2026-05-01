import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

const ITEMS = [
  {
    q: 'Do I need a domain?',
    a: 'No. We provide a public link.',
  },
  {
    q: 'What happens in 24h?',
    a: 'We review, build, deploy, and send back a link.',
  },
  {
    q: 'What projects work?',
    a: 'Standard web apps: Next.js, React, Vue, static sites.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  const ref = useFadeIn()
  return (
    <section className="py-24">
      <div ref={ref} className="fade-in-section mx-auto max-w-2xl px-6">
        <h2 className="text-center font-serif text-4xl tracking-tight text-ink">
          FAQ
        </h2>

        <div className="mt-12 divide-y divide-border">
          {ITEMS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between py-5 text-left"
                >
                  <span className="text-sm font-semibold text-ink pr-4">{item.q}</span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? 'max-h-40 pb-5' : 'max-h-0'
                  }`}
                >
                  <p className="text-sm leading-relaxed text-muted">{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
