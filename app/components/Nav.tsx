export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm tracking-wide text-text-primary"
        >
          <span className="qubit-dot" aria-hidden="true" />
          VV
        </a>
        <nav className="flex gap-6 font-mono text-xs uppercase tracking-widest text-text-muted">
          <a href="#now" className="transition-colors hover:text-text-primary">
            Now
          </a>
          <a href="#record" className="transition-colors hover:text-text-primary">
            Track record
          </a>
          <a href="#venture" className="transition-colors hover:text-text-primary">
            Venture
          </a>
          <a href="#contact" className="transition-colors hover:text-text-primary">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
