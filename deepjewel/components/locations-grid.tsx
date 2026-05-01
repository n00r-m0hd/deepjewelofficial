'use client'

import Image from "next/image"
import { MapPin, Phone, Clock } from "lucide-react"

const locations = [
  {
    id: 1,
    name: "Deep Jewel - Downtown",
    mall: "Central Plaza Mall",
    address: "123 Premium Street, Downtown",
    phone: "+91 98765 43210",
    hours: "10:00 AM - 8:00 PM",
    image: "/location-downtown.jpg",
  },
  {
    id: 2,
    name: "Deep Jewel - Westside",
    mall: "Westside Shopping Center",
    address: "456 Luxury Avenue, Westside",
    phone: "+91 98765 43211",
    hours: "10:00 AM - 9:00 PM",
    image: "/location-westside.jpg",
  },
  {
    id: 3,
    name: "Deep Jewel - City Center",
    mall: "City Center Complex",
    address: "789 Elegance Road, City Center",
    phone: "+91 98765 43212",
    hours: "11:00 AM - 9:00 PM",
    image: "/location-city-center.jpg",
  },
  {
    id: 4,
    name: "Deep Jewel - Elite District",
    mall: "Elite Heights Mall",
    address: "321 Diamond Plaza, Elite District",
    phone: "+91 98765 43213",
    hours: "10:00 AM - 8:30 PM",
    image: "/location-elite.jpg",
  },
  {
    id: 5,
    name: "Deep Jewel - Grand Square",
    mall: "Grand Square Galleria",
    address: "654 Royal Street, Grand Square",
    phone: "+91 98765 43214",
    hours: "10:00 AM - 9:00 PM",
    image: "/location-grand-square.jpg",
  },
  {
    id: 6,
    name: "Deep Jewel - Prestige Point",
    mall: "Prestige Point Plaza",
    address: "987 Monarch Road, Prestige Point",
    phone: "+91 98765 43215",
    hours: "11:00 AM - 8:00 PM",
    image: "/location-prestige.jpg",
  },
]

export function LocationsGrid() {
  return (
    <section className="py-16 md:py-24 px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location) => (
            <div
              key={location.id}
              className="group bg-background border border-foreground/10 rounded-lg overflow-hidden hover:border-accent/40 transition-all duration-500 hover:shadow-xl"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-72 overflow-hidden bg-foreground/5">
                <Image
                  src={location.image || "/placeholder.svg"}
                  alt={location.name}
                  width={400}
                  height={300}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content Container */}
              <div className="p-6 md:p-8 space-y-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-serif font-light text-foreground mb-1">
                    {location.name}
                  </h3>
                  <p className="text-sm md:text-base text-foreground/60 font-light">
                    {location.mall}
                  </p>
                </div>

                {/* Divider */}
                <div className="w-8 h-[1px] bg-accent/60" />

                {/* Details */}
                <div className="space-y-3">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent/70 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {location.address}
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-accent/70 flex-shrink-0" />
                    <a href={`tel:${location.phone}`} className="text-sm text-foreground/70 hover:text-accent transition-colors">
                      {location.phone}
                    </a>
                  </div>

                  {/* Hours */}
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-accent/70 flex-shrink-0" />
                    <p className="text-sm text-foreground/70">
                      {location.hours}
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full mt-6 px-6 py-3 bg-foreground/5 border border-accent/30 text-foreground hover:bg-accent/10 hover:border-accent transition-all duration-500 rounded-lg text-sm font-light tracking-wider uppercase">
                  Visit Location
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
