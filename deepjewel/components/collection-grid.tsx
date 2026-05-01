"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

interface Collection {
  id: number
  title: string
  image: string
  description: string
  count: string
}

export function CollectionGrid() {
  const [collections, setCollections] = useState<Collection[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8080/api/products/?collection=discover")
        const data = await res.json()

        // Map API response to match Collection interface
        const formatted: Collection[] = data.map((item: any) => ({
          id: item.id,
          title: item.name,
          image: item.image || "/placeholder.svg?height=300&width=300&query=jewelry",
          description: item.description || "",
          count: `${item.quantity} Pieces`,
        }))

        setCollections(formatted)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching collections:", error)
        setLoading(false)
      }
    }

    fetchCollections()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <p className="text-lg text-muted-foreground">Loading collections...</p>
      </div>
    )
  }

  return (
    <section id="collections" className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="inline-block mb-3 sm:mb-4 px-4 py-2 bg-accent/10 rounded-full border border-accent/30">
            <p className="text-xs sm:text-sm font-mono tracking-widest text-accent">CURATED COLLECTIONS</p>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4 sm:mb-6 text-foreground text-balance">
            Discover Our Collections
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-mono max-w-2xl mx-auto px-2">
            {"Handpicked jewelry pieces crafted with precision and passion for every moment"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
          {collections.map((collection) => (
            <Card
              key={collection.id}
              className="group relative overflow-hidden cursor-pointer border border-border/50 hover:border-accent/50 transition-all duration-500 hover:shadow-lg"
            >
              <div className="aspect-square relative overflow-hidden bg-muted">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/70 opacity-60 group-hover:opacity-75 transition-opacity duration-500" />

                <div className="absolute top-2 right-2 bg-accent/85 backdrop-blur-md px-2 py-1 rounded-full border border-accent/50">
                  <p className="text-xs font-mono tracking-wide text-accent-foreground font-semibold line-clamp-1">
                    {collection.count}
                  </p>
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-3 text-white">
                  <h3 className="text-xs sm:text-sm md:text-base font-light mb-1 line-clamp-1">{collection.title}</h3>
                  <p className="text-xs font-mono opacity-75 mb-2 group-hover:opacity-90 transition-opacity line-clamp-1">
                    {collection.description}
                  </p>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1">
                    <span className="text-xs font-mono tracking-wider">EXPLORE</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20 text-center">
          <p className="text-sm sm:text-base text-muted-foreground mb-6">{"Explore all jewelry collections"}</p>
          <button className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-mono tracking-wider text-xs sm:text-sm font-semibold rounded-sm border border-primary/50 hover:border-primary hover:shadow-lg">
            Browse All Collections
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
