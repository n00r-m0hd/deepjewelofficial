"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      const collections = ["Rings", "Necklaces", "Bracelets", "Earrings", "Anklets", "Pendants"]
      const results = collections.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
      document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })
      setSearchQuery("")
      setSearchOpen(false)
    }
  }

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md border-b border-foreground/5"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo - Added Link to home */}
          <Link href="/" onClick={closeMenu} className="flex items-center gap-2 group">
            <span className="text-2xl md:text-3xl font-light tracking-tight text-foreground group-hover:text-accent transition-colors duration-500 font-serif">
              Deep Jewel
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            <a
              href="/#collections"
              className="text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-colors duration-500 relative group"
            >
              Collections
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-500" />
            </a>
            <a
              href="/#featured"
              className="text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-colors duration-500 relative group"
            >
              Featured
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-500" />
            </a>
            <Link
              href="/about-us"
              className="text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-colors duration-500 relative group"
            >
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-500" />
            </Link>
            <Link
              href="/locations"
              className="text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-colors duration-500 relative group"
            >
              Locations
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-500" />
            </Link>
            <a
              href="/#testimonials"
              className="text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-colors duration-500 relative group"
            >
              Reviews
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-500" />
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-2 bg-background/80 border border-accent/30 rounded-full text-sm text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-accent transition-all duration-300 w-48"
                  autoFocus
                />
                <Button
                  type="submit"
                  variant="ghost"
                  size="icon"
                  className="hover:bg-accent/10 hover:text-accent transition-all duration-500 rounded-full text-foreground/70 h-10 w-10"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </form>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                className="hidden md:flex hover:bg-accent/10 hover:text-accent transition-all duration-500 rounded-full text-foreground/70 h-10 w-10"
              >
                <Search className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-accent/10 hover:text-accent transition-all duration-500 rounded-full ml-2 text-foreground/70 h-10 w-10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-foreground/10 bg-background/98 backdrop-blur-sm animate-in slide-in-from-top-5 duration-500">
          <div className="px-6 py-8 space-y-6">
            <form onSubmit={handleSearch} className="flex items-center gap-2 mb-6">
              <input
                type="text"
                placeholder="Search collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 bg-background/80 border border-accent/30 rounded-full text-sm text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-accent transition-all duration-300"
              />
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="hover:bg-accent/10 hover:text-accent transition-all duration-500 rounded-full text-foreground/70 h-10 w-10"
              >
                <Search className="h-4 w-4" />
              </Button>
            </form>
            <a
              href="/#collections"
              className="block text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-all hover:translate-x-2 duration-500"
              onClick={closeMenu}
            >
              Collections
            </a>
            <a
              href="/#featured"
              className="block text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-all hover:translate-x-2 duration-500"
              onClick={closeMenu}
            >
              Featured
            </a>
            <Link
              href="/about-us"
              className="block text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-all hover:translate-x-2 duration-500"
              onClick={closeMenu}
            >
              About Us
            </Link>
            <Link
              href="/locations"
              className="block text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-all hover:translate-x-2 duration-500"
              onClick={closeMenu}
            >
              Locations
            </Link>
            <a
              href="/#testimonials"
              className="block text-sm font-normal tracking-wider uppercase text-foreground/70 hover:text-accent transition-all hover:translate-x-2 duration-500"
              onClick={closeMenu}
            >
              Reviews
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
