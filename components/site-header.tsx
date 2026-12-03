'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#topics', label: 'Topics' },
  { href: '#how', label: 'How it works' },
  { href: '#why', label: 'Why it matters' },
]

const sourceUrl = 'https://www.nature.com/subjects/molecular-biology'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const media = window.matchMedia('(min-width: 768px)')
    const onResize = () => {
      if (media.matches) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onResize)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <a href="#top" onClick={close} className="flex items-center gap-2 font-semibold text-primary">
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
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 md:inline-block"
        >
          Read more
        </a>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex size-10 items-center justify-center rounded-md text-primary transition-colors hover:bg-secondary md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Sections"
        hidden={!open}
        className="border-t bg-background md:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-6 py-2">
          {links.map((link) => (
            <li key={link.href} className="border-b last:border-b-0">
              <a
                href={link.href}
                onClick={close}
                className="block py-4 text-base font-medium text-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-6xl px-6 pb-6">
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="block rounded-md bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Read more on nature.com
          </a>
        </div>
      </nav>
    </header>
  )
}
