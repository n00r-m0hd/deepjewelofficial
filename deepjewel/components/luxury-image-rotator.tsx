"use client"

import { useState, useEffect } from "react"

type SliderItem = {
  id: number
  image: string
  title: string
  subtitle: string
  is_active: boolean
}

export function LuxuryImageRotator() {
  const [luxuryImages, setLuxuryImages] = useState<SliderItem[]>([])
  const [current, setCurrent] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)

  // Fetch data from API
  useEffect(() => {
    async function fetchSlider() {
      try {
        const res = await fetch("http://localhost:8080/api/sliders")
        const data: SliderItem[] = await res.json()
        // Filter only active sliders
        setLuxuryImages(data.filter((item) => item.is_active))
        console.log("Fetched sliders:", data)
      } catch (err) {
        console.error("Failed to fetch sliders:", err)
      }
    }

    fetchSlider()
  }, [])

  // Autoplay
  useEffect(() => {
    if (!isAutoplay || luxuryImages.length === 0) return

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % luxuryImages.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoplay, luxuryImages])

  const goToSlide = (index: number) => {
    setCurrent(index)
    setIsAutoplay(false)
  }

  const next = () => {
    setCurrent((prev) => (prev + 1) % luxuryImages.length)
    setIsAutoplay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + luxuryImages.length) % luxuryImages.length)
    setIsAutoplay(false)
  }

  if (luxuryImages.length === 0) {
    return <div className="w-full h-96 flex items-center justify-center text-gray-500">Loading sliders...</div>
  }

  return (
    <section className="relative w-full h-96 md:h-[500px] overflow-hidden bg-black">
      {/* Image Container */}
      <div className="relative w-full h-full">
        {luxuryImages.map((image, index) => (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image.image || "/placeholder.svg"}
              alt={image.title}
              className="w-full h-full object-cover"
              loading="eager"
              decoding="async"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-3 drop-shadow-lg">{image.title}</h2>
              <p className="text-lg md:text-xl font-light drop-shadow-md">{image.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Previous image"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Next image"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {luxuryImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all duration-300 ${
              index === current ? "bg-white w-8 h-2.5 shadow-lg" : "bg-white/40 w-2.5 h-2.5 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Autoplay Toggle Button */}
      <button
        onClick={() => setIsAutoplay(!isAutoplay)}
        className="absolute top-6 right-6 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
      >
        {isAutoplay ? "Pause" : "Play"}
      </button>
    </section>
  )
}
