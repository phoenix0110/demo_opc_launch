import { useFadeIn } from '../hooks/useFadeIn'

const POINTS = [
  {
    title: 'You build. We ship.',
    desc: 'Many solo builders can create a demo, but get stuck on deployment, domains, and infrastructure.',
  },
  {
    title: 'Launch shouldn\'t be the bottleneck.',
    desc: 'Publishing a product shouldn\'t require DevOps skills. One-person companies need speed, not pipelines.',
  },
  {
    title: 'What you really need is a link.',
    desc: 'A link you can share with users, post on communities, or send to investors. That\'s what we deliver.',
  },
]

export default function WhyThisExists() {
  const ref = useFadeIn()
  return (
    <section className="py-24">
      <div ref={ref} className="fade-in-section mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">
            Vibe coding gets you a product.{' '}
            <span className="text-orange">We get it into the world.</span>
          </h2>
          <p className="mt-4 text-muted">
            The gap between "it works on my machine" and "anyone can visit it" is
            bigger than it should be.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {POINTS.map((p) => (
            <div key={p.title} className="rounded-xl border border-border bg-white p-8">
              <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
