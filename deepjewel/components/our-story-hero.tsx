export function OurStoryHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-secondary pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background z-10" />
        <img
          src="/luxury-jewelry-workshop-artisan-crafting.jpg"
          alt="Deep Jewel workshop"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto py-20">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-balance mb-6 text-foreground tracking-tight">
          Our <span className="text-accent">Story</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
          A journey of passion, craftsmanship, and the pursuit of perfection in every piece
        </p>
      </div>
    </section>
  )
}
