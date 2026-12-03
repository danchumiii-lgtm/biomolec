import { ArrowUpRight } from 'lucide-react'

const audiences = ['Students', 'Researchers', 'Science enthusiasts']

export function Hero() {
  return (
    <section id="top" className="border-b">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
        <div className="flex flex-col gap-8 md:col-span-8">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            A project by Daniel I. Chumán
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-primary md:text-6xl">
            Latest News about Molecular Biology
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            A news hub on the latest breakthroughs in molecular biology. It turns complex research
            papers and journal releases into clear, accessible summaries — with regular updates,
            topic categories and links to the original studies.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#topics"
              className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore the topics
            </a>
            <a
              href="https://www.nature.com/subjects/molecular-biology"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-1 py-3 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              nature.com/subjects/molecular-biology
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="flex flex-col justify-end gap-4 md:col-span-4" aria-label="Who it is for">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Written for
          </p>
          <ul className="flex flex-col border-t">
            {audiences.map((audience) => (
              <li key={audience} className="border-b py-3 text-lg font-medium">
                {audience}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
