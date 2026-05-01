export default function FinalCTA() {
  return (
    <section className="bg-ink py-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-serif text-4xl tracking-tight text-cream md:text-5xl">
          Ready to launch?
        </h2>
        <p className="mt-4 text-muted">
          Paste your GitHub repo and get a public product link within 24 hours.
          No setup, no config, no deployment headaches.
        </p>
        <a
          href="#hero-input"
          className="mt-8 inline-block rounded-full bg-orange px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Submit your GitHub repo
        </a>
      </div>
    </section>
  )
}
