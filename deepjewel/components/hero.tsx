"use client"

import { Button } from "@/components/ui/button"
import dynamic from "next/dynamic"
import { useState } from "react"
import { AppointmentModal } from "./appointment-modal"

const JewelryScene = dynamic(() => import("./jewelry-3d-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gradient-to-br from-amber-950 to-black flex items-center justify-center">
      <div className="text-white text-center">
        <div className="inline-block animate-spin">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full" />
        </div>
        <p className="mt-4 text-sm tracking-widest">Loading luxury showcase...</p>
      </div>
    </div>
  ),
})

export function Hero() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false)

  return (
    <section className="relative w-full pt-20">
      {/* 3D Hero Section */}
      <div className="relative w-full h-[70vh] md:h-[85vh] lg:h-screen overflow-hidden bg-gradient-to-br from-amber-950 via-black to-black">
        {/* 3D Jewelry Scene */}
        <div className="absolute inset-0 w-full h-full">
          <JewelryScene />
        </div>

        {/* Enhanced gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Animated background lights */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl animate-pulse delay-1000" />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center pointer-events-none">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 pointer-events-auto">
            <div className="max-w-2xl space-y-6 md:space-y-8 animate-fade-in">
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-accent/50 rounded-full px-5 py-2.5 hover:bg-white/10 transition-all">
                <span className="inline-block w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-xs md:text-sm tracking-widest uppercase font-light text-accent">
                  Exclusive Luxury Collection
                </span>
              </div>

              {/* Main Heading */}
              <div className="space-y-4">
                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light leading-tight text-white text-balance font-serif tracking-tight">
                  Deep Jewel
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl font-light text-amber-200">
                  Where Artistry Meets Eternity
                </p>
              </div>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-300 max-w-xl font-light leading-relaxed">
                Experience the pinnacle of craftsmanship. Each piece is a masterpiece, handcrafted with precision and
                passion to capture the essence of timeless elegance.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="px-8 py-6 text-base font-light tracking-wider border-2 border-accent text-accent hover:bg-accent hover:text-black transition-all bg-transparent"
                  onClick={() => setIsAppointmentOpen(true)}
                >
                  Schedule Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none">
          <span className="text-xs tracking-widest uppercase text-gray-400 font-light">Scroll to discover</span>
          <div className="w-[2px] h-8 bg-gradient-to-b from-accent to-transparent animate-bounce" />
        </div>
      </div>

      {/* Appointment Modal */}
      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
    </section>
  )
}
