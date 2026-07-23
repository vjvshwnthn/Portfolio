export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-nav">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl font-bold text-white">
          VV
        </a>
        <nav className="hidden gap-8 font-display text-sm font-semibold uppercase tracking-wide text-text-on-nav md:flex">
          <a href="#now" className="transition-colors hover:text-white">
            Now
          </a>
          <a
            href="#work-with-me"
            className="transition-colors hover:text-white"
          >
            Work with me
          </a>
          <a href="#record" className="transition-colors hover:text-white">
            Track record
          </a>
          <a href="#venture" className="transition-colors hover:text-white">
            Venture
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-md border border-accent px-4 py-2 font-display text-xs font-bold uppercase tracking-wide text-accent transition-colors hover:bg-accent hover:text-white"
        >
          Book a call
        </a>
      </div>
    </header>
  );
}
