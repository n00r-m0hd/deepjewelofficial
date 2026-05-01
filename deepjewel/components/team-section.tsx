import { Code, Palette, UsersIcon, Camera } from "lucide-react"

export function TeamSection() {
  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & Creative Director",
      image: "/professional-indian-jewelry-designer-portrait.jpg",
      description: "Visionary leader with 15 years of experience in luxury jewelry design",
      icon: Palette,
    },
    {
      name: "Priya Sharma",
      role: "Master Artisan",
      image: "/professional-indian-female-artisan-portrait.jpg",
      description: "Expert craftswoman specializing in intricate handcrafted pieces",
      icon: UsersIcon,
    },
    {
      name: "Arjun Patel",
      role: "Lead Developer",
      image: "/professional-indian-male-developer-portrait.jpg",
      description: "Tech innovator bringing Deep Jewel's vision to digital life",
      icon: Code,
    },
    {
      name: "Meera Singh",
      role: "Brand Manager",
      image: "/professional-indian-female-manager-portrait.jpg",
      description: "Storyteller crafting the narrative behind every collection",
      icon: Camera,
    },
  ]

  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight">
            Meet Our <span className="text-accent">Team</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The passionate individuals behind Deep Jewel's success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <member.icon className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-xl font-light text-foreground mb-1">{member.name}</h3>
              <p className="text-sm text-accent mb-2 font-mono tracking-wide">{member.role}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
