import { Sparkles, Heart, Award } from "lucide-react"

export function FounderStory() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6 tracking-tight">
              The Beginning of <span className="text-accent">Deep Jewel</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2024, Deep Jewel was born from a profound passion for creating jewelry that transcends mere
                adornment. Our founder envisioned a brand where each piece would carry not just beauty, but a story, a
                soul, and a connection to the wearer.
              </p>
              <p>
                With years of experience in jewelry design and a deep appreciation for craftsmanship, the journey began
                in a small workshop with a single vision: to create timeless pieces that celebrate life's most precious
                moments.
              </p>
              <p>
                Today, Deep Jewel stands as a testament to that vision, combining traditional techniques with
                contemporary design to create jewelry that speaks to the heart and stands the test of time.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="text-center">
                <Award className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-light text-foreground">50+</div>
                <div className="text-sm text-muted-foreground">Collections</div>
              </div>
              <div className="text-center">
                <Heart className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-light text-foreground">5000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <Sparkles className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-light text-foreground">100%</div>
                <div className="text-sm text-muted-foreground">Handcrafted</div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-lg transform rotate-3" />
              <img
                src="/elegant-jewelry-designer-founder-portrait.jpg"
                alt="Deep Jewel Founder"
                className="relative rounded-lg shadow-2xl w-full object-cover aspect-[3/4]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
