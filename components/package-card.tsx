"use client"

import Image from "next/image"
import { useState } from "react"
import { MapPin, Calendar, ChevronDown } from "lucide-react"

interface PackageCardProps {
  id: string
  image: string
  destination: string
  description: string
  duration: string
  price?: number
  badge?: string
  aboutText: string
}

export function PackageCard({ id, image, destination, description, duration, badge, aboutText }: PackageCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-2xl smooth-transition hover:translate-y-[-4px]">
      {/* Image */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-muted">
        <Image
          src={image || "/placeholder.svg"}
          alt={destination}
          fill
          className="object-cover hover:scale-110 smooth-transition"
        />
        {badge && (
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
            {badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg text-foreground">{destination}</h3>
          <MapPin size={20} className="text-primary flex-shrink-0" />
        </div>

        <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{description}</p>

        {/* Details */}
        <div className="flex gap-4 mb-4 text-sm">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-primary" />
            <span className="text-foreground/70">{duration}</span>
          </div>
        </div>

        {/* About Section */}
        {isExpanded && (
          <div className="mb-4 p-3 bg-gradient-primary rounded-lg text-sm text-foreground/80 animate-in fade-in">
            {aboutText}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-primary font-medium rounded-lg hover:bg-blue-100 smooth-transition text-sm"
          >
            About <ChevronDown size={16} className={`smooth-transition ${isExpanded ? "rotate-180" : ""}`} />
          </button>
          <a
            href={`https://wa.me/9392562226?text=${encodeURIComponent(`I want to book ${destination} package.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-blue-700 smooth-transition text-sm"
          >
            Book Now
          </a>
        </div>
      </div>
    </div>
  )
}
