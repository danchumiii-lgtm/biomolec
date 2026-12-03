import { ArrowUpRight } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Where to read more
          </p>
          <a
            href="https://www.nature.com/subjects/molecular-biology"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xl font-semibold text-primary underline-offset-4 hover:underline md:text-2xl"
          >
            nature.com/subjects/molecular-biology
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
        </div>
        <div className="flex flex-col gap-1 md:text-right">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Made by
          </p>
          <p className="text-lg font-medium">Daniel I. Chumán</p>
        </div>
      </div>
    </footer>
  )
}
