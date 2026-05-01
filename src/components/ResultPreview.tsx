import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

export default function ResultPreview() {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText('https://demo-name.public.app')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const ref = useFadeIn()
  return (
    <section className="bg-white py-24">
      <div ref={ref} className="fade-in-section mx-auto max-w-6xl px-6">
        <h2 className="text-center font-serif text-4xl tracking-tight text-ink">
          What you'll receive
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          A public product link, ready to share with anyone.
        </p>

        <div className="mx-auto mt-12 max-w-lg rounded-2xl border border-border bg-cream/60 p-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-green uppercase tracking-wider">
            <span className="inline-block h-2 w-2 rounded-full bg-green" />
            Live
          </div>

          <h3 className="mt-4 text-lg font-semibold text-ink">
            Public product link
          </h3>

          <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-3">
            <svg className="h-4 w-4 shrink-0 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 003 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
            <span className="text-sm font-medium text-ink">
              https://demo-name.public.app
            </span>
          </div>

          <div className="mt-5 flex gap-3">
            <button className="flex-1 cursor-pointer rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-cream transition-opacity hover:opacity-90">
              Open product
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 cursor-pointer rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-cream"
            >
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider">
              Ready to share with
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Early users', 'Communities', 'Potential customers', 'Investors & partners'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-lime/40 px-3 py-1 text-xs font-medium text-ink"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
