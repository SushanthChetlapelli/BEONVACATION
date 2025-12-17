import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { PackageCard } from "@/components/package-card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "International Packages - BEONVACATION",
  description: "Explore our premium international travel packages around the world.",
}

const internationalPackages = [
  {
    id: "1",
    image: "/dubai-desert-sand.jpg",
    destination: "Dubai Luxury Tour",
    description: "Desert safari, Burj Khalifa",
    duration: "4N / 5D",
    badge: "Popular",
    aboutText:
      "Experience luxury in Dubai with desert safaris, visit the iconic Burj Khalifa, explore world-class shopping malls, and enjoy stunning city views.",
  },
  {
    id: "2",
    image: "/bali-beach-temple-indonesia.jpg",
    destination: "Bali Honeymoon Escape",
    description: "Beaches, temples, resorts",
    duration: "5N / 6D",
    badge: "Honeymoon",
    aboutText:
      "Romantic getaway to Bali featuring pristine beaches, ancient Hindu temples, luxury resorts, and breathtaking sunsets perfect for couples.",
  },
  {
    id: "3",
    image: "/placeholder.jpg",
    destination: "Maldives Water Villa Stay",
    description: "Overwater villas, snorkeling",
    duration: "3N / 4D",
    badge: "Luxury",
    aboutText:
      "Ultimate luxury in the Maldives with overwater villa accommodation, crystal clear waters, world-class snorkeling, and pristine white sand beaches.",
  },
  {
    id: "4",
    image: "/southeast-asia-culture.jpg",
    destination: "Singapore City Explorer",
    description: "Universal Studios, Marina Bay",
    duration: "4N / 5D",
    badge: "Family",
    aboutText:
      "Explore Singapore's attractions including Universal Studios, Marina Bay Sands, Gardens by the Bay, and Sentosa Island adventures.",
  },
  {
    id: "5",
    image: "/placeholder.jpg",
    destination: "Thailand Fun Holiday",
    description: "Bangkok, Pattaya, Phuket",
    duration: "5N / 6D",
    badge: "Trending",
    aboutText:
      "Experience the best of Thailand from bustling Bangkok markets and temples to Pattaya's beaches and Phuket's stunning coastline.",
  },
  {
    id: "6",
    image: "/paris-eiffel-tower-sunset.png",
    destination: "Paris Romantic Tour",
    description: "Eiffel Tower, Seine cruise",
    duration: "5N / 6D",
    badge: "Romantic",
    aboutText:
      "Fall in love with Paris - visit the Eiffel Tower, enjoy a romantic Seine River cruise, explore the Louvre, and savor French cuisine.",
  },
  {
    id: "7",
    image: "/swiss-alps-mountains-snow.png",
    destination: "Switzerland Scenic Trip",
    description: "Alps, scenic trains",
    duration: "6N / 7D",
    badge: "Exclusive",
    aboutText:
      "Discover Switzerland's majestic Alps, scenic train journeys through mountain passes, charming villages, and world-famous chocolate.",
  },
  {
    id: "8",
    image: "/placeholder.jpg",
    destination: "Sri Lanka Cultural Tour",
    description: "Kandy, Nuwara Eliya",
    duration: "4N / 5D",
    aboutText:
      "Explore Sri Lanka's cultural heritage in Kandy, tea plantations of Nuwara Eliya, ancient temples, and beautiful landscapes.",
  },
]

export default function InternationalPackagesPage() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h1 className="text-5xl font-bold mb-4 text-foreground">International Packages</h1>
          <p className="text-lg text-foreground/70 mb-12">Explore destinations around the world</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {internationalPackages.map((pkg) => (
              <PackageCard key={pkg.id} {...pkg} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
