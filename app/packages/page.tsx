import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { PackageCard } from "@/components/package-card"
import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "All Packages - BEONVACATION",
  description: "Explore our complete collection of domestic and international travel packages.",
}

const popularPackages = [
  {
    id: "p1",
    image: "/goa-beach-sunset.jpg",
    destination: "Goa Beach Escape",
    description: "Beaches, nightlife, water sports",
    duration: "3N / 4D",
    badge: "Popular",
    aboutText:
      "Experience the vibrant beaches of Goa with golden sands, exciting water sports, Portuguese heritage, and legendary nightlife.",
  },
  {
    id: "p2",
    image: "/dubai-desert-sand.jpg",
    destination: "Dubai Luxury Tour",
    description: "Desert safari, Burj Khalifa",
    duration: "4N / 5D",
    badge: "Trending",
    aboutText:
      "Experience luxury in Dubai with desert safaris, visit the iconic Burj Khalifa, and explore world-class shopping malls.",
  },
  {
    id: "p3",
    image: "/bali-beach-temple-indonesia.jpg",
    destination: "Bali Honeymoon Escape",
    description: "Beaches, temples, resorts",
    duration: "5N / 6D",
    badge: "Honeymoon",
    aboutText:
      "Romantic getaway to Bali featuring pristine beaches, ancient Hindu temples, and luxury resorts perfect for couples.",
  },
  {
    id: "p4",
    image: "/himachal-pradesh-mountains-snow.jpg",
    destination: "Manali & Solang Valley",
    description: "Snow, adventure, scenic mountains",
    duration: "4N / 5D",
    aboutText:
      "Discover the snow-capped beauty of Manali and Solang Valley with thrilling adventure activities and stunning mountain views.",
  },
  {
    id: "p5",
    image: "/paris-eiffel-tower-sunset.png",
    destination: "Paris Romantic Tour",
    description: "Eiffel Tower, Seine cruise",
    duration: "5N / 6D",
    badge: "Romantic",
    aboutText:
      "Fall in love with Paris - visit the Eiffel Tower, enjoy a romantic Seine River cruise, and explore the Louvre.",
  },
  {
    id: "p6",
    image: "/kerala-backwaters-houseboat.png",
    destination: "Kerala Backwaters & Hills",
    description: "Munnar, Alleppey houseboat",
    duration: "5N / 6D",
    badge: "Exclusive",
    aboutText:
      "Experience God's Own Country with tea gardens of Munnar, serene backwater cruises in Alleppey, and lush green landscapes.",
  },
  {
    id: "p7",
    image: "/swiss-alps-mountains-snow.png",
    destination: "Switzerland Scenic Trip",
    description: "Alps, scenic trains",
    duration: "6N / 7D",
    badge: "Luxury",
    aboutText:
      "Discover Switzerland's majestic Alps, scenic train journeys through mountain passes, and charming villages.",
  },
  {
    id: "p8",
    image: "/beautiful-destination-travel-landscape-scenic-view.jpg",
    destination: "Kashmir Paradise Tour",
    description: "Dal Lake, Gulmarg, Pahalgam",
    duration: "5N / 6D",
    aboutText:
      "Explore the paradise on earth - Kashmir. Enjoy shikara rides on Dal Lake, ski in Gulmarg, and trek through scenic Pahalgam.",
  },
]

export default function AllPackagesPage() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 text-foreground">All Packages</h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Explore our handpicked selection of popular travel experiences
            </p>
          </div>

          {/* Popular Packages Grid */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">🔥 Popular Packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularPackages.map((pkg) => (
                <PackageCard key={pkg.id} {...pkg} />
              ))}
            </div>
          </section>

          {/* Browse by Category */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/packages/domestic"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-blue-700 smooth-transition"
            >
              🇮🇳 View All Domestic <ArrowRight size={18} />
            </Link>
            <Link
              href="/packages/international"
              className="inline-flex items-center gap-2 bg-white text-primary border-2 border-primary px-8 py-3 rounded-full font-semibold hover:bg-blue-50 smooth-transition"
            >
              🌍 View All International <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
