import { CakeSlice } from 'lucide-react'

const links = [
  { href: '#designs', label: 'Designs' },
  { href: '#tips', label: 'Tips' },
  { href: '#about', label: 'About' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <CakeSlice className="size-6 text-primary" aria-hidden="true" />
          <span className="font-serif text-xl font-semibold">Crumb &amp; Bloom</span>
        </a>
        <nav aria-label="Main">
          <ul className="flex items-center gap-6 text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
