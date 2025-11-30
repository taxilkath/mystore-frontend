"use client"

import React, { useState, useEffect } from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import { getSafeImageSrc } from "@lib/util/image"

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Premium Hayati vape images for carousel
  const carouselImages = [
    {
      url: "https://hayativapor.com/cdn/shop/files/promaxBanner-mobile_1920x.jpg?v=1692871591",
      alt: "Hayati Pro Max - Premium Vape Collection"
    },
    {
      url: "https://www.justvape365.co.uk/mtill/uploads/blog/top-5-hayati-vape-picks-in-2025-21-1753169082.webp",
      alt: "Top 5 Hayati Vape Picks 2025"
    },
    {
      url: "https://www.legionofvapers.com/wp-content/uploads/2025/04/Hayati-Remix-2400-Disposable-Vape-Promo-2.webp",
      alt: "Hayati Remix 2400 Disposable Vape"
    }
  ]

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [carouselImages.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden bg-background">
      {/* Carousel Container */}
      <div className="relative w-full h-full">
        {/* Images */}
        <div className="relative w-full h-full">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentSlide 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-105'
              }`}
            >
              <img
                src={getSafeImageSrc(image.url)}
                alt={image.alt}
                className="w-full h-full object-cover object-center"
              />
              
              {/* Premium overlay for better contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60"></div>
              
              {/* Optional: Gold accent overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent"></div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 p-3 bg-background-card/80 hover:bg-background-card text-primary hover:text-accent rounded-full transition-all duration-300 hover:scale-110 group"
          aria-label="Previous image"
        >
          <ChevronLeftIcon className="h-6 w-6 group-hover:animate-glow-coral" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 bg-background-card/80 hover:bg-background-card text-primary hover:text-accent rounded-full transition-all duration-300 hover:scale-110 group"
          aria-label="Next image"
        >
          <ChevronRightIcon className="h-6 w-6 group-hover:animate-glow-coral" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-primary scale-125 animate-glow-gold'
                  : 'bg-secondary/50 hover:bg-accent/70 hover:scale-110'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Premium Brand Badge */}
        <div className="absolute top-6 md:top-8 left-6 md:left-8 z-10">
          <div className="bg-background-card/90 backdrop-blur-sm border border-primary/30 rounded-lg px-4 py-2">
            <span className="text-primary font-headline font-bold text-sm md:text-base">
              Premium Collection
            </span>
          </div>
        </div>

        {/* Slide Counter */}
        <div className="absolute top-6 md:top-8 right-6 md:right-8 z-10">
          <div className="bg-background-card/90 backdrop-blur-sm border border-primary/30 rounded-lg px-3 py-1">
            <span className="text-secondary font-body text-sm">
              {currentSlide + 1} / {carouselImages.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero