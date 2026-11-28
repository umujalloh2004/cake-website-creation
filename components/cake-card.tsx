import Image from 'next/image'
import type { CakeDesign } from '@/lib/cakes'

export function CakeCard({ cake }: { cake: CakeDesign }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-background">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={cake.image}
          alt={`${cake.name} example`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium">
          {cake.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl">{cake.name}</h3>
          <p className="shrink-0 text-right">
            <span className="sr-only">Starting at </span>
            <span className="font-serif text-2xl text-primary">${cake.price}</span>
          </p>
        </div>
        <p className="flex-1 leading-relaxed text-muted-foreground">{cake.description}</p>
        <dl className="flex flex-wrap gap-x-6 gap-y-3 border-t pt-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Difficulty</dt>
            <dd className="font-medium">{cake.difficulty}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Best for</dt>
            <dd className="font-medium">{cake.bestFor}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Serves</dt>
            <dd className="font-medium">{cake.serves}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
