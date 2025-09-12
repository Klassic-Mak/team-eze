"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/professional-photographer-taking-wedding-photos-in.jpg"
          alt="Professional Photography"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute top-20 left-20 w-2 h-2 bg-primary rounded-full breathing-glow floating-element opacity-60"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-primary rounded-full pulse-gold floating-element opacity-40"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-primary rounded-full breathing-glow floating-element opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up font-sans">
          <span className="font-light">Team</span>
          <span className="font-black text-gradient">Eze</span>
          <span className="block text-gradient mt-2 font-extralight tracking-wider">Photography</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in-up max-w-2xl mx-auto leading-relaxed font-light">
          Capturing life's precious moments with artistic excellence and professional dedication
        </p>
        <div className="flex justify-center animate-fade-in-up">
          <Button
            size="lg"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg modern-card breathing-glow font-medium"
          >
            Book Session
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-primary/70 breathing-glow" />
      </div>
    </section>
  )
}
