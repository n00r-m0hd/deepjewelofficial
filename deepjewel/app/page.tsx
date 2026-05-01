import { Hero } from "@/components/hero"
import { CollectionGrid } from "@/components/collection-grid"
import { FeaturedProducts } from "@/components/featured-products"
import { BrandStory } from "@/components/brand-story"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { LuxuryImageRotator } from "@/components/luxury-image-rotator"
import { FeaturedCarousel } from "@/components/featured-carousel"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <div className="mt-16 md:mt-24">
        <LuxuryImageRotator />
        <FeaturedCarousel />
      </div>
      <CollectionGrid />
      <FeaturedProducts />
      <BrandStory />
      <Testimonials />
      <Footer />
    </main>
  )
}
