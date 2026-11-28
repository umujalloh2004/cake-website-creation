import { Layers, Palette, Snowflake, Sparkles } from 'lucide-react'

const tips = [
  {
    icon: Snowflake,
    title: 'Chill between layers',
    text: 'A cold cake is a stable cake. Refrigerate after the crumb coat for crisp, clean finishes.',
  },
  {
    icon: Layers,
    title: 'Level every tier',
    text: 'Trim domed tops with a serrated knife so layers stack straight and stand tall.',
  },
  {
    icon: Palette,
    title: 'Limit your palette',
    text: 'Two or three colors look intentional. Pull tones from flowers, fruit or the party theme.',
  },
  {
    icon: Sparkles,
    title: 'Finish with intention',
    text: 'One striking topper often beats many small ones. Let the design breathe.',
  },
]

export function TipsSection() {
  return (
    <section id="tips" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <h2 className="font-serif text-4xl text-balance">Decorating tips</h2>
      <p className="mt-3 max-w-lg text-muted-foreground">
        Simple habits that make any design look bakery-perfect.
      </p>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tips.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col gap-3 rounded-2xl bg-secondary p-6">
            <Icon className="size-6 text-primary" aria-hidden="true" />
            <h3 className="font-serif text-xl text-secondary-foreground">{title}</h3>
            <p className="text-sm leading-relaxed text-secondary-foreground/80">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
