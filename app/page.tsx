import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { DesignsGallery } from '@/components/designs-gallery'
import { TipsSection } from '@/components/tips-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <DesignsGallery />
        <TipsSection />
      </main>
      <SiteFooter />
    </>
  )
}
