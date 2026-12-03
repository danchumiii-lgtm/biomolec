const topics = [
  { code: 'GE', name: 'Gene editing', note: 'Recent discoveries in tools like CRISPR.' },
  { code: 'PS', name: 'Protein structure', note: 'How proteins fold and take their shape.' },
  { code: 'RT', name: 'RNA therapeutics', note: 'Treatments built on RNA.' },
  { code: 'EP', name: 'Epigenetics', note: 'Changes in how genes are regulated.' },
  { code: 'SB', name: 'Synthetic biology', note: 'Designing and building biological systems.' },
]

export function Topics() {
  return (
    <section id="topics" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Five fields, one place
          </h2>
          <p className="max-w-md text-pretty leading-relaxed opacity-80">
            Coverage is organized into topic categories so readers can follow a single field or
            explore across all of them.
          </p>
        </div>

        <ul className="grid grid-cols-1 border-t border-primary-foreground/20 sm:grid-cols-2 lg:grid-cols-5">
          {topics.map((topic) => (
            <li
              key={topic.code}
              className="flex flex-col gap-6 border-b border-primary-foreground/20 py-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span
                aria-hidden="true"
                className="flex size-12 items-center justify-center rounded-md border border-primary-foreground/30 font-mono text-sm"
              >
                {topic.code}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold">{topic.name}</h3>
                <p className="text-sm leading-relaxed opacity-80">{topic.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
