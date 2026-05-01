import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { OurStoryHero } from "@/components/our-story-hero"
import { FounderStory } from "@/components/founder-story"
import { TeamSection } from "@/components/team-section"
import { OurValues } from "@/components/our-values"

export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <OurStoryHero />
      <FounderStory />
      <OurValues />
      <TeamSection />
      <Footer />
    </main>
  )
}
