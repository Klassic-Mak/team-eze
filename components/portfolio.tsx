"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

const portfolioItems = [
  {
    id: 1,
    title: "Wedding Bliss",
    category: "Wedding",
    image: "/elegant-wedding-ceremony-with-bride-and-groom-exch.jpg",
    description: "A beautiful ceremony captured in golden hour light",
  },
  {
    id: 2,
    title: "Corporate Excellence",
    category: "Corporate",
    image: "/professional-business-headshot-of-executive-in-mod.jpg",
    description: "Professional headshots for business leaders",
  },
  {
    id: 3,
    title: "Family Moments",
    category: "Portrait",
    image: "/happy-family-portrait-in-natural-outdoor-setting.jpg",
    description: "Capturing genuine family connections",
  },
  {
    id: 4,
    title: "Fashion Forward",
    category: "Fashion",
    image: "/high-fashion-model-in-dramatic-lighting-studio-set.jpg",
    description: "Editorial fashion photography with dramatic lighting",
  },
  {
    id: 5,
    title: "Event Celebration",
    category: "Event",
    image: "/elegant-corporate-event-with-people-networking-and.jpg",
    description: "Corporate event documentation",
  },
  {
    id: 6,
    title: "Artistic Vision",
    category: "Portrait",
    image: "/artistic-black-and-white-portrait-with-dramatic-sh.jpg",
    description: "Creative portrait with artistic flair",
  },
]

const categories = ["All", "Wedding", "Corporate", "Portrait", "Fashion", "Event"]

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<(typeof portfolioItems)[0] | null>(null)

  const filteredItems =
    selectedCategory === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
            Our <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore our collection of captured moments, each telling a unique story through our lens
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className={`cursor-pointer px-6 py-2 text-sm transition-all hover-scale ${
                selectedCategory === category
                  ? "bg-primary text-dark-contrast"
                  : "border-primary text-primary hover:bg-primary hover:text-dark-contrast"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className="group cursor-pointer overflow-hidden bg-card border-border hover-scale"
              onClick={() => setSelectedImage(item)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-high-contrast">{item.title}</h3>
                    <Badge variant="secondary" className="bg-primary-subtle text-dark-contrast">
                      {item.category}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
              >
                <X className="h-8 w-8" />
              </button>
              <img
                src={selectedImage.image || "/placeholder.svg"}
                alt={selectedImage.title}
                className="max-w-full max-h-full object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-6">
                <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-lg">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
