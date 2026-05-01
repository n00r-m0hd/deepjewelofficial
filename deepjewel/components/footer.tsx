import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Deep Jewel</h3>
            <p className="text-primary-foreground/80 mb-6 font-mono text-sm leading-relaxed">
              {"Creating timeless elegance through exquisite craftsmanship since 1998."}
            </p>
            <div className="flex gap-4">
              <Button size="icon" variant="ghost" className="hover:bg-primary-foreground/10">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary-foreground/10">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary-foreground/10">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-normal mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-3 font-mono text-sm">
              <li>
                <a
                  href="#collections"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#featured"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Featured Products
                </a>
              </li>
              <li>
                <a href="#story" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-lg font-normal mb-4 tracking-wide">Customer Care</h4>
            <ul className="space-y-3 font-mono text-sm">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Returns & Exchange
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-normal mb-4 tracking-wide">Contact Us</h4>
            <ul className="space-y-4 font-mono text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80">{"123 Jewelry Lane, Mumbai, India 400001"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-primary-foreground/80">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-primary-foreground/80">hello@deepjewel.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-primary-foreground/20 pt-12 mb-12">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-xl font-normal mb-3">Subscribe to Our Newsletter</h4>
            <p className="text-primary-foreground/80 mb-6 font-mono text-sm">
              {"Get exclusive offers and updates on new collections"}
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 font-mono"
              />
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-mono tracking-wider">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm font-mono">
            {"© 2025 Deep Jewel. All rights reserved. | Crafted with passion for timeless elegance."}
          </p>
        </div>
      </div>
    </footer>
  )
}
