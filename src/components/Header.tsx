export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-serif text-2xl text-ink tracking-tight">
          OPC Launch
        </a>

        <nav className="flex items-center gap-8">
          <a
            href="#how-it-works"
            className="hidden text-sm font-medium text-muted transition-colors hover:text-ink sm:block"
          >
            How it works
          </a>
          <a
            href="#hero-input"
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-cream transition-opacity hover:opacity-90"
          >
            Submit repo
          </a>
        </nav>
      </div>
    </header>
  )
}
