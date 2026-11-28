export function SiteFooter() {
  return (
    <footer id="about" className="scroll-mt-20 bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-md flex-col gap-3">
          <p className="font-serif text-3xl">Crumb &amp; Bloom</p>
          <p className="leading-relaxed text-background/75">
            A little corner of the internet celebrating the craft, creativity and
            joy of cake design.
          </p>
        </div>
        <p className="text-sm text-background/60">
          {'© 2026 Crumb & Bloom. Baked with love.'}
        </p>
      </div>
    </footer>
  )
}
