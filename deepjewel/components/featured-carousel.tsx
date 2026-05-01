"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CarouselProduct {
  id: number
  name: string
  price: string
  originalPrice: string
  discount: string
  image: string
}

export function FeaturedCarousel() {
  const [products, setProducts] = useState<CarouselProduct[]>([])
  const [current, setCurrent] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(4)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  // Fetch products from API
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://127.0.0.1:8080/api/products/?collection=bestsellers")
        const data = await res.json()

        // Map API response to CarouselProduct type
        const mapped: CarouselProduct[] = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          price: `₹${parseFloat(item.price).toFixed(0)}`,
          originalPrice: `₹${parseFloat(item.original_price).toFixed(0)}`,
          discount: `-${Math.round(item.save_percentage)}%`,
          image: item.image,
        }))

        setProducts(mapped)
      } catch (err) {
        console.error("Failed to fetch products:", err)
      }
    }

    fetchProducts()
  }, [])

  // Adjust items per view on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerView(1)
      else if (window.innerWidth < 1024) setItemsPerView(2)
      else if (window.innerWidth < 1536) setItemsPerView(3)
      else setItemsPerView(4)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const next = () => {
    setCurrent((prev) => (prev + itemsPerView >= products.length ? 0 : prev + itemsPerView))
  }

  const prev = () => {
    setCurrent((prev) => (prev - itemsPerView < 0 ? Math.max(0, products.length - itemsPerView) : prev - itemsPerView))
  }

  if (products.length === 0) {
    return <div className="w-full h-96 flex items-center justify-center text-gray-500">Loading products...</div>
  }

  return (
    <section className="py-24 bg-gradient-to-b from-white via-accent/5 to-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="text-accent font-serif text-sm tracking-widest uppercase mb-4">Curated Collections</p>
          <h2 className="text-5xl md:text-6xl font-serif text-foreground mb-6 font-bold">Our Bestsellers</h2>
          <p className="text-foreground/60 font-sans text-lg max-w-2xl mx-auto leading-relaxed">
            Discover our most coveted jewelry pieces, handcrafted to perfection and loved by thousands
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-accent via-accent to-transparent mx-auto mt-8"></div>
        </div>

        {/* Carousel */}
        <div className="relative group">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${current * (100 / itemsPerView)}%)`,
              }}
            >
              {products.map((product) => (
                <div key={product.id} className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 flex-shrink-0 px-3 md:px-4">
                  <div
                    className="group/card bg-white rounded-xl overflow-hidden h-full transition-all duration-500 hover:shadow-2xl border border-accent/10 flex flex-col backdrop-blur-sm"
                    onMouseEnter={() => setHoveredId(product.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div className="relative w-full aspect-square bg-gradient-to-br from-accent/8 via-accent/5 to-white overflow-hidden flex items-center justify-center flex-shrink-0">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover/card:scale-125 transition-transform duration-700"
                        loading="eager"
                        decoding="async"
                      />
                      <div className="absolute top-6 right-6 bg-accent text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl transform hover:scale-110 transition-transform duration-300">
                        {product.discount}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-sm md:text-base font-serif text-foreground mb-4 line-clamp-2 group-hover/card:text-accent transition-colors duration-300 font-semibold">
                        {product.name}
                      </h3>
                      <div className="mb-6 space-y-2 mt-auto">
                        <div className="flex items-baseline gap-3">
                          <span className="text-2xl font-bold text-foreground">{product.price}</span>
                          <span className="text-sm text-foreground/40 line-through">{product.originalPrice}</span>
                        </div>
                        <p className="text-xs text-accent font-semibold tracking-wide">SAVE {product.discount}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 md:-translate-x-12 bg-accent text-white p-4 rounded-full shadow-2xl hover:bg-accent/90 transition-all opacity-0 group-hover:opacity-100 z-10 hover:scale-125 duration-300 border border-accent/20"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 md:translate-x-12 bg-accent text-white p-4 rounded-full shadow-2xl hover:bg-accent/90 transition-all opacity-0 group-hover:opacity-100 z-10 hover:scale-125 duration-300 border border-accent/20"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {Array.from({ length: Math.ceil(products.length / itemsPerView) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i * itemsPerView)}
              className={`rounded-full transition-all duration-500 ${
                i === Math.floor(current / itemsPerView)
                  ? "bg-accent w-10 h-3 shadow-lg"
                  : "bg-accent/20 w-3 h-3 hover:bg-accent/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
