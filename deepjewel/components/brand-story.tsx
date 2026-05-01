"use client"

import { useEffect, useState } from "react"

interface ArtProduct {
  id: number
  name: string
  image: string
}

export function BrandStory() {
  const [products, setProducts] = useState<ArtProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "http://127.0.0.1:8080/api/products/?collection=art_of_timeless_beauty"
        )
        const data = await res.json()
        console.log("Fetched brand story products:", data)

        const formatted: ArtProduct[] = data.map((item: any) => ({
          id: item.id,
          name: item.name || "Art Piece",
          image: item.image || "/placeholder.svg"
        }))

        setProducts(formatted)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching art products:", error)
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <p className="text-lg text-muted-foreground">Loading brand story products...</p>
      </div>
    )
  }

  return (
    <section id="story" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Section */}
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-light text-foreground text-balance">
              The Art of Timeless Beauty
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground font-mono leading-relaxed">
              <p className="text-pretty">
                Deep Jewel represents more than just fine jewelry—it embodies a legacy of exceptional craftsmanship and artistic vision that spans generations.
              </p>
              <p className="text-pretty">
                Each piece in our collection is meticulously handcrafted by master artisans, combining traditional techniques with contemporary design sensibilities to create jewelry that transcends time.
              </p>
              <p className="text-pretty">
                From the careful selection of precious stones to the final polish, every step of our creation process is guided by an unwavering commitment to perfection and beauty.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-4xl font-light text-accent mb-2">25+</div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground font-mono">Years Legacy</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-light text-accent mb-2">5000+</div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground font-mono">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-light text-accent mb-2">100%</div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground font-mono">Handcrafted</div>
              </div>
            </div>
          </div>

          {/* Image Grid Section */}
          <div className="grid grid-cols-2 gap-4">
            {products.slice(0, 2).map((product, idx) => (
              <div key={product.id} className={idx === 2 ? "space-y-4 pt-12" : "space-y-4"}>
                {idx === 0 ? (
                  <>
                    <div className="aspect-square overflow-hidden rounded-sm">
                      <img
                        src={products[0].image}
                        alt={products[0].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {products[1] && (
                      <div className="aspect-[4/3] overflow-hidden rounded-sm">
                        <img
                          src={products[1].image}
                          alt={products[1].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {products[2] && (
                      <div className="aspect-[4/3] overflow-hidden rounded-sm">
                        <img
                          src={products[2].image}
                          alt={products[2].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    {products[3] && (
                      <div className="aspect-square overflow-hidden rounded-sm">
                        <img
                          src={products[3].image}
                          alt={products[3].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
