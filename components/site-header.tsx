const links = [
  { href: '#topics', label: 'Topics' },
  { href: '#how', label: 'How it works' },
  { href: '#why', label: 'Why it matters' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-semibold text-primary">
          <span aria-hidden="true" className="font-mono text-sm">
            {'5′→3′'}
          </span>
          <span>Molecular Biology News</span>
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="https://www.nature.com/subjects/molecular-biology"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Read more
        </a>
      </div>
    </header>
  )
}
