'use client'

import { useState } from 'react'
import { cakeCategories, cakeDesigns } from '@/lib/cakes'
import { CakeCard } from '@/components/cake-card'
import { cn } from '@/lib/utils'

export function DesignsGallery() {
  const [active, setActive] = useState<(typeof cakeCategories)[number]>('All')
  const visible =
    active === 'All' ? cakeDesigns : cakeDesigns.filter((c) => c.category === active)

  return (
    <section id="designs" className="scroll-mt-20 bg-card py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <h2 className="font-serif text-4xl text-balance">Popular cake designs</h2>
            <p className="max-w-lg text-muted-foreground text-pretty">
              Six styles loved by bakers and party hosts alike. Filter by mood to
              find your perfect match.
            </p>
          </div>
          <div role="group" aria-label="Filter designs by category" className="flex flex-wrap gap-2">
            {cakeCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm transition-colors',
                  active === category
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'bg-background hover:bg-secondary',
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cake) => (
            <li key={cake.id}>
              <CakeCard cake={cake} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
