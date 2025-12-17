"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"

const carouselImages = [
  {
    src: "/beautiful-destination-travel-landscape-scenic-view.jpg",
    alt: "Beautiful travel destination",
    title: "Discover Amazing Places",
    subtitle: "Explore the world's most breathtaking destinations",
  },
  {
    src: "/paris-eiffel-tower-sunset.png",
    alt: "Paris Eiffel Tower",
    title: "Experience Paris",
    subtitle: "The City of Light awaits your arrival",
  },
  {
    src: "/bali-beach-temple-indonesia.jpg",
    alt: "Bali Beach Temple",
    title: "Escape to Bali",
    subtitle: "Tropical paradise with beaches and temples",
  },
  {
    src: "/swiss-alps-mountains-snow.png",
    alt: "Swiss Alps",
    title: "Alpine Adventures",
    subtitle: "Majestic mountains and scenic landscapes",
  },
  {
    src: "/dubai-desert-sand.jpg",
    alt: "Dubai Desert",
    title: "Luxury in Dubai",
    subtitle: "Desert safaris and world-class experiences",
  },
]

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length)
  }, [])

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  return (
    <section 
      className="relative w-full h-screen overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Slides */}
      {carouselImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            priority={index === 0}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          {/* Dynamic Title */}
          <h1 
            key={currentIndex}
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 animate-fade-in"
          >
            {carouselImages[currentIndex].title}
          </h1>
          <p 
            key={`sub-${currentIndex}`}
            className="text-xl sm:text-2xl mb-6 text-white/90 animate-fade-in"
          >
            {carouselImages[currentIndex].subtitle}
          </p>

          {/* Quote */}
          <div className="mb-8">
            <p className="text-lg sm:text-xl italic text-white/80">
              "Travel is the only thing you buy that makes you richer"
            </p>
          </div>

          {/* CTA Button */}
          <a
            href="#packages"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 text-lg shadow-lg hover:shadow-xl hover:scale-105"
          >
            Explore Packages <ArrowRight size={24} />
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/70 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  )
}

