import { type FormEvent, useState } from 'react'

const GITHUB_RE = /^https:\/\/github\.com\/[a-zA-Z0-9_-]+\/[a-zA-Z0-9._-]+\/?$/

type CardState = 'idle' | 'error' | 'success'

export default function Hero() {
  const [url, setUrl] = useState('')
  const [state, setState] = useState<CardState>('idle')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!GITHUB_RE.test(url.trim())) {
      setState('error')
      return
    }
    setState('success')
  }

  return (
    <section className="mx-auto grid max-w-6xl animate-fade-up gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
      {/* Left — messaging */}
      <div className="max-w-xl">
        <span className="inline-block rounded-full border border-border px-4 py-1 text-xs font-semibold tracking-wide text-muted uppercase">
          For one-person companies
        </span>

        <h1 className="mt-6 font-serif text-5xl leading-[1.1] tracking-tight text-ink md:text-6xl">
          Paste your GitHub repo.{' '}
          <span className="text-orange">Get a public product link.</span>
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-muted">
          Built for solo builders turning vibe-coded projects into real,
          shareable products. Submit your GitHub link and we'll review, deploy,
          and return a public domain link within 24 hours.
        </p>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink">
          <span className="flex items-center gap-2">
            <CheckIcon />
            No server setup
          </span>
          <span className="flex items-center gap-2">
            <CheckIcon />
            No deployment maze
          </span>
          <span className="flex items-center gap-2">
            <CheckIcon />
            Live in 24 hours
          </span>
        </div>
      </div>

      {/* Right — action card */}
      <div
        id="hero-input"
        className="w-full rounded-2xl border border-border bg-white p-8 shadow-sm lg:max-w-md lg:justify-self-end"
      >
        {state === 'success' ? (
          <SuccessCard />
        ) : (
          <SubmitCard
            url={url}
            error={state === 'error'}
            onUrlChange={(v) => {
              setUrl(v)
              if (state === 'error') setState('idle')
            }}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </section>
  )
}

function SubmitCard({
  url,
  error,
  onUrlChange,
  onSubmit,
}: {
  url: string
  error: boolean
  onUrlChange: (v: string) => void
  onSubmit: (e: FormEvent) => void
}) {
  return (
    <>
      <h2 className="text-lg font-semibold text-ink">Submit your repo</h2>

      <form onSubmit={onSubmit} className="mt-5">
        <label htmlFor="github-url" className="sr-only">
          GitHub URL
        </label>
        <input
          id="github-url"
          type="url"
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          placeholder="https://github.com/yourname/your-product"
          className={`w-full rounded-lg border bg-cream/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-orange focus:ring-2 focus:ring-orange/20 ${
            error ? 'border-red-400' : 'border-border'
          }`}
        />
        {error && (
          <p className="mt-2 text-xs text-red-500">
            Please paste a valid GitHub repository URL.
          </p>
        )}

        <button
          type="submit"
          className="mt-4 w-full cursor-pointer rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Submit repo
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-muted">
        Paste a public GitHub repository link. No deployment config required.
      </p>

      {/* 3-step mini flow */}
      <div className="mt-8 space-y-3 border-t border-border pt-6">
        {STEPS.map((s) => (
          <div key={s.num} className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink">
              {s.num}
            </span>
            <span className="text-sm text-muted">{s.text}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-green">
        <ClockIcon />
        Reviewed &amp; deployed within 24 hours
      </div>
    </>
  )
}

function SuccessCard() {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green/10">
        <svg className="h-7 w-7 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 className="text-xl font-semibold text-ink">Repo received</h2>
      <p className="mt-2 text-sm text-muted">
        We'll review and deploy your project within 24 hours.
        <br />
        You'll receive a public domain link once it's ready.
      </p>

      <div className="mt-8 space-y-3 text-left">
        <StatusRow done label="GitHub link received" />
        <StatusRow label="Review in progress" />
        <StatusRow label="Deployment pending" />
      </div>
    </div>
  )
}

function StatusRow({ done, label }: { done?: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      {done ? (
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green text-white">
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
      ) : (
        <span className="h-5 w-5 rounded-full border-2 border-border" />
      )}
      <span className={done ? 'font-medium text-ink' : 'text-muted'}>{label}</span>
    </div>
  )
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <path strokeLinecap="round" d="M12 6v6l4 2" />
    </svg>
  )
}

const STEPS = [
  { num: 1, text: 'Paste your GitHub repo link' },
  { num: 2, text: 'We review & deploy within 24h' },
  { num: 3, text: 'Receive your public product link' },
]
