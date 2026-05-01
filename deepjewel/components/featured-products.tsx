"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface Product {
  id: number
  name: string
  image: string
  price: string
  originalPrice: string
  discount: string
}

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8080/api/products/?collection=featured")
        const data = await res.json()

        // Map API response to match Product interface
        const formatted: Product[] = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          image: item.image || "/placeholder.svg",
          price: `₹${parseFloat(item.price).toLocaleString("en-IN")}`,
          originalPrice: `₹${parseFloat(item.original_price).toLocaleString("en-IN")}`,
          discount: `${Math.round(item.save_percentage)}% OFF`,
        }))

        setProducts(formatted)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching featured products:", error)
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <p className="text-lg text-muted-foreground">Loading featured products...</p>
      </div>
    )
  }

  return (
    <section id="featured" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light mb-4 text-foreground text-balance">Featured Collections</h2>
          <p className="text-lg text-muted-foreground font-mono">
            {"Handpicked pieces from our finest artisans"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 text-xs font-mono tracking-wider">
                  {product.discount}
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-normal mb-3 text-foreground">{product.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-normal text-foreground">{product.price}</span>
                  <span className="text-sm text-muted-foreground line-through font-mono">{product.originalPrice}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#collections"
            className="inline-block px-8 py-3 border-2 border-foreground text-foreground hover:bg-foreground hover:text-white transition-all duration-300 font-mono tracking-wider"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  )
}
