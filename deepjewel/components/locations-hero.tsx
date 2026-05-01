export function LocationsHero() {
  return (
    <section className="pt-24 md:pt-32 pb-12 md:pb-16 px-6 lg:px-8 bg-gradient-to-b from-background/50 to-background">
      <div className="mx-auto max-w-6xl">
        <div className="text-center space-y-4 md:space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-foreground tracking-tight">
            Visit Our Showrooms
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 font-light max-w-2xl mx-auto">
            Discover Deep Jewel's exquisite collections at our premium locations across the city. Experience luxury jewelry shopping like never before.
          </p>
          <div className="flex items-center justify-center gap-2 pt-4">
            <div className="w-12 h-[1px] bg-accent/60" />
            <div className="w-3 h-3 rounded-full bg-accent" />
            <div className="w-12 h-[1px] bg-accent/60" />
          </div>
        </div>
      </div>
    </section>
  )
}
