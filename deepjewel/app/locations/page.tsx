import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { LocationsHero } from "@/components/locations-hero"
import { LocationsGrid } from "@/components/locations-grid"

export default function LocationsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <LocationsHero />
      <LocationsGrid />
      <Footer />
    </main>
  )
}
