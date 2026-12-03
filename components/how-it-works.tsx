import { FileText, RefreshCw, Tags, Link2 } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'Clear summaries',
    body: 'Complex research papers and journal releases are turned into clear, accessible summaries.',
  },
  {
    icon: RefreshCw,
    title: 'Regular updates',
    body: 'New breakthroughs are added regularly so readers can stay informed.',
  },
  {
    icon: Tags,
    title: 'Topic categories',
    body: 'Stories are grouped by field, making it easy to follow what interests you.',
  },
  {
    icon: Link2,
    title: 'Links to original studies',
    body: 'Every summary points back to the source so readers can explore each field further.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="border-b">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            How it works
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-primary md:text-4xl">
            From the paper to the point
          </h2>
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:col-span-8">
          {features.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3">
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
