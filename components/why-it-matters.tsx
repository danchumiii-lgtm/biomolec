const fields = ['Medicine', 'Agriculture', 'Biotechnology']

export function WhyItMatters() {
  return (
    <section id="why" className="border-b bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Why it matters
        </p>
        <blockquote className="max-w-4xl text-balance text-2xl font-medium leading-snug text-primary md:text-4xl">
          Molecular biology is driving breakthroughs in medicine, agriculture and biotechnology. A
          clear, reliable news source helps people keep up with discoveries that will shape health
          and society.
        </blockquote>
        <ul className="flex flex-wrap gap-3" aria-label="Fields shaped by molecular biology">
          {fields.map((field) => (
            <li
              key={field}
              className="rounded-full border border-primary/30 bg-card px-4 py-2 text-sm font-medium text-primary"
            >
              {field}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
