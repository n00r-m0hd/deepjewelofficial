import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    review:
      "The quality and craftsmanship of Deep Jewel is unmatched. I purchased a bridal set and received countless compliments. The attention to detail is extraordinary.",
    rating: 5,
  },
  {
    name: "Aisha Patel",
    review:
      "Absolutely stunning collection! The jewelry pieces are elegant and timeless. Customer service was exceptional throughout my purchase.",
    rating: 5,
  },
  {
    name: "Meera Kapoor",
    review:
      "I have been a loyal customer for years. Deep Jewel never disappoints with their exquisite designs and premium quality. Highly recommended!",
    rating: 5,
  },
  {
    name: "Anjali Singh",
    review:
      "Beautiful jewelry at reasonable prices. The craftsmanship is top-notch and the designs are both traditional and contemporary. Love my collection!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light mb-4 text-foreground text-balance">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground font-mono">{"Testimonials from our valued customers"}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed text-pretty">{`"${testimonial.review}"`}</p>
                <p className="font-normal text-foreground">{testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
