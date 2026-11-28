import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      <div className="flex flex-col gap-6">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          The art of cake design
        </p>
        <h1 className="font-serif text-5xl leading-tight text-balance md:text-6xl">
          Every celebration deserves a beautiful cake.
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
          From rustic naked layers to sparkling geodes, discover the cake designs
          that turn sweet moments into unforgettable ones.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" render={<a href="#designs" />} nativeButton={false}>
            Explore designs
          </Button>
          <Button size="lg" variant="outline" render={<a href="#tips" />} nativeButton={false}>
            Decorating tips
          </Button>
        </div>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted">
        <Image
          src="/images/hero-cake.png"
          alt="Three-tier cream buttercream cake decorated with pink roses and berries"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
