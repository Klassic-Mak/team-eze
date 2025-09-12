"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, Users, Building, Heart, Palette, Calendar } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Wedding Photography",
    description: "Capture your special day with romantic, timeless images that tell your love story.",
    features: ["Full day coverage", "Engagement session", "Online gallery", "Print release"],
    price: "Starting at $2,500",
  },
  {
    icon: Users,
    title: "Portrait Sessions",
    description: "Professional portraits for individuals, families, and groups in studio or on location.",
    features: ["1-2 hour session", "Multiple outfit changes", "Retouched images", "Print options"],
    price: "Starting at $350",
  },
  {
    icon: Building,
    title: "Corporate Photography",
    description: "Professional headshots and corporate event photography for your business needs.",
    features: ["Headshot sessions", "Event coverage", "Brand photography", "Quick turnaround"],
    price: "Starting at $500",
  },
  {
    icon: Palette,
    title: "Fashion & Editorial",
    description: "Creative fashion photography and editorial shoots with artistic vision.",
    features: ["Creative direction", "Studio or location", "Model coordination", "Retouching included"],
    price: "Starting at $800",
  },
  {
    icon: Calendar,
    title: "Event Photography",
    description: "Document your special events, parties, and celebrations with professional coverage.",
    features: ["Full event coverage", "Candid moments", "Group photos", "Same-day previews"],
    price: "Starting at $600",
  },
  {
    icon: Camera,
    title: "Commercial Photography",
    description: "Product photography, architectural shots, and commercial imagery for your business.",
    features: ["Product photography", "Architectural shots", "Commercial use rights", "Multiple formats"],
    price: "Starting at $750",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Professional photography services tailored to capture your unique moments and vision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group bg-card border-border hover-scale h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold text-high-contrast mb-2">{service.title}</CardTitle>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-4">
                  <p className="text-lg font-bold text-primary mb-4">{service.price}</p>
                  <Button
                    className="w-full bg-primary text-dark-contrast hover:bg-primary/90"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
