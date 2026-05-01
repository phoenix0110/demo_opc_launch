import { useFadeIn } from '../hooks/useFadeIn'

const STEPS = [
  {
    num: '01',
    title: 'Paste your GitHub repo',
    desc: 'No setup forms. No cloud configuration. Just paste your public repo link.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.193-9.193a4.5 4.5 0 00-6.364 0l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'We review and deploy',
    desc: 'We check the project and publish it to a public domain within 24 hours.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Share your product link',
    desc: 'Send it to users, communities, investors, or early customers.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const ref = useFadeIn()
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div ref={ref} className="fade-in-section mx-auto max-w-6xl px-6">
        <h2 className="text-center font-serif text-4xl tracking-tight text-ink">
          How it works
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          Three steps. No config. No cloud expertise required.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="group rounded-xl border border-border bg-cream/40 p-8 transition-shadow hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-orange">
                {step.icon}
              </div>
              <span className="text-xs font-bold tracking-widest text-orange uppercase">
                Step {step.num}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
