import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { PackageCard } from "@/components/package-card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Domestic Packages - BEONVACATION",
  description: "Explore amazing domestic travel packages across India.",
}

const domesticPackages = [
  {
    id: "1",
    image: "/goa-beach-sunset.jpg",
    destination: "Goa Beach Escape",
    description: "Beaches, nightlife, water sports",
    duration: "3N / 4D",
    badge: "Popular",
    aboutText:
      "Experience the vibrant beaches of Goa with golden sands, exciting water sports, Portuguese heritage, and legendary nightlife that makes this destination unforgettable.",
  },
  {
    id: "2",
    image: "/himachal-pradesh-mountains-snow.jpg",
    destination: "Manali & Solang Valley",
    description: "Snow, adventure, scenic mountains",
    duration: "4N / 5D",
    badge: "Trending",
    aboutText:
      "Discover the snow-capped beauty of Manali and Solang Valley with thrilling adventure activities, stunning mountain views, and serene landscapes.",
  },
  {
    id: "3",
    image: "/beautiful-destination-travel-landscape-scenic-view.jpg",
    destination: "Kashmir Paradise Tour",
    description: "Dal Lake, Gulmarg, Pahalgam",
    duration: "5N / 6D",
    badge: "Exclusive",
    aboutText:
      "Explore the paradise on earth - Kashmir. Enjoy shikara rides on Dal Lake, ski in Gulmarg, and trek through the scenic Pahalgam valleys.",
  },
  {
    id: "4",
    image: "/kerala-backwaters-houseboat.png",
    destination: "Kerala Backwaters & Hills",
    description: "Munnar, Alleppey houseboat",
    duration: "5N / 6D",
    aboutText:
      "Experience God's Own Country with tea gardens of Munnar, serene backwater cruises in Alleppey, and the lush green landscapes of Kerala.",
  },
  {
    id: "5",
    image: "/mountain-trekking-hiking.jpg",
    destination: "Ooty & Coonoor",
    description: "Tea gardens, toy train",
    duration: "3N / 4D",
    aboutText:
      "Ride the famous Nilgiri Mountain Railway toy train, explore beautiful tea estates, and enjoy the pleasant weather of these charming hill stations.",
  },
  {
    id: "6",
    image: "/taj-mahal-agra-india.jpg",
    destination: "Jaipur Royal Heritage",
    description: "Forts, palaces, culture",
    duration: "2N / 3D",
    aboutText:
      "Discover the Pink City's majestic forts and palaces including Amber Fort, City Palace, and Hawa Mahal. Experience royal Rajasthani culture and cuisine.",
  },
  {
    id: "7",
    image: "/placeholder.jpg",
    destination: "Varanasi Spiritual Tour",
    description: "Ganga Aarti, temples",
    duration: "2N / 3D",
    aboutText:
      "Experience the spiritual heart of India with the mesmerizing Ganga Aarti, ancient temples, and boat rides on the sacred Ganges River.",
  },
  {
    id: "8",
    image: "/beach-india-coast.jpg",
    destination: "Andaman Island Getaway",
    description: "Havelock, snorkeling, beaches",
    duration: "4N / 5D",
    badge: "Adventure",
    aboutText:
      "Explore pristine beaches of Havelock Island, enjoy snorkeling in crystal clear waters, and discover the natural beauty of the Andaman Islands.",
  },
]

export default function DomesticPackagesPage() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h1 className="text-5xl font-bold mb-4 text-foreground">Domestic Packages</h1>
          <p className="text-lg text-foreground/70 mb-12">Discover incredible destinations across India</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {domesticPackages.map((pkg) => (
              <PackageCard key={pkg.id} {...pkg} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
