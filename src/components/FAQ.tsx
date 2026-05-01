import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

const ITEMS = [
  {
    q: 'Do I need to buy a domain?',
    a: 'No. During the demo phase we provide a public domain link for your project at no cost.',
  },
  {
    q: 'What happens during the 24 hours?',
    a: 'We run a basic review, check your project can build and run, handle deployment, and return an accessible link.',
  },
  {
    q: 'What kind of projects are supported?',
    a: 'We prioritize standard web projects — Next.js, React, Vue, static sites, and similar frameworks.',
  },
  {
    q: 'What do I need to do after submitting?',
    a: "Just wait for the result. If your project is missing build information we'll reach out with guidance.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  const ref = useFadeIn()
  return (
    <section className="py-24">
      <div ref={ref} className="fade-in-section mx-auto max-w-2xl px-6">
        <h2 className="text-center font-serif text-4xl tracking-tight text-ink">
          Frequently asked questions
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
