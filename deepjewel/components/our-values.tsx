import { Gem, Users, Leaf, Shield } from "lucide-react"

export function OurValues() {
  const values = [
    {
      icon: Gem,
      title: "Exceptional Quality",
      description:
        "We source only the finest materials and employ master artisans to ensure each piece meets our exacting standards.",
    },
    {
      icon: Users,
      title: "Customer Connection",
      description:
        "Every customer is part of our family. We build lasting relationships through trust, care, and personalized service.",
    },
    {
      icon: Leaf,
      title: "Sustainable Practices",
      description:
        "We are committed to ethical sourcing and sustainable practices that respect our planet and communities.",
    },
    {
      icon: Shield,
      title: "Lifetime Guarantee",
      description: "Our confidence in craftsmanship is reflected in our lifetime guarantee on all Deep Jewel pieces.",
    },
  ]

  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight">
            Our <span className="text-accent">Values</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The principles that guide every decision we make and every piece we create
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4 group-hover:bg-accent/20 transition-colors">
                <value.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-light text-foreground mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
