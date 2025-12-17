import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { PackageCard } from "@/components/package-card"
import { HeroCarousel } from "@/components/hero-carousel"
import { ArrowRight, Heart, Mountain, Users, Crown, UserCheck, Sparkles, Briefcase } from "lucide-react"
import Link from "next/link"

const featuredPackages = [
  {
    id: "1",
    image: "/paris-eiffel-tower-sunset.png",
    destination: "Paris",
    description: "Experience the City of Light with iconic landmarks",
    duration: "5 Days",
    badge: "Popular",
    aboutText: "Visit the Eiffel Tower, Louvre Museum, and Seine River. Enjoy French cuisine and romantic evenings.",
  },
  {
    id: "2",
    image: "/bali-beach-temple-indonesia.jpg",
    destination: "Bali",
    description: "Tropical paradise with beaches and ancient temples",
    duration: "4 Days",
    badge: "Trending",
    aboutText:
      "Relax on pristine beaches, explore Hindu temples, and enjoy traditional massages in this tropical haven.",
  },
  {
    id: "3",
    image: "/tokyo-japan-neon-lights.jpg",
    destination: "Tokyo",
    description: "Modern metropolis blending tradition and technology",
    duration: "6 Days",
    aboutText:
      "Experience cutting-edge technology, historic temples, and world-class cuisine in Japan's vibrant capital.",
  },
  {
    id: "4",
    image: "/swiss-alps-mountains-snow.png",
    destination: "Switzerland",
    description: "Alpine adventures in the heart of Europe",
    duration: "7 Days",
    badge: "Exclusive",
    aboutText: "Explore magnificent mountain peaks, picturesque villages, and world-renowned chocolate in Switzerland.",
  },
]

const specialPackages = [
  {
    id: "honeymoon",
    icon: Heart,
    title: "Honeymoon Packages",
    emoji: "💑",
    description: "Goa, Maldives, Bali, Manali",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
  },
  {
    id: "adventure",
    icon: Mountain,
    title: "Adventure Tours",
    emoji: "🏔️",
    description: "Trekking, river rafting, paragliding",
    color: "from-emerald-500 to-green-500",
    bgColor: "bg-emerald-50",
  },
  {
    id: "family",
    icon: Users,
    title: "Family Holiday Packages",
    emoji: "👨‍👩‍👧",
    description: "Kid-friendly resorts & sightseeing",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
  },
  {
    id: "luxury",
    icon: Crown,
    title: "Luxury Travel Experiences",
    emoji: "👑",
    description: "5-star stays, private transfers",
    color: "from-amber-500 to-yellow-500",
    bgColor: "bg-amber-50",
  },
  {
    id: "group",
    icon: UserCheck,
    title: "Group Tour Packages",
    emoji: "🧑‍🤝‍🧑",
    description: "Friends & corporate groups",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-50",
  },
  {
    id: "spiritual",
    icon: Sparkles,
    title: "Spiritual & Pilgrimage Tours",
    emoji: "🕉️",
    description: "Char Dham, Varanasi, Tirupati",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-50",
  },
  {
    id: "corporate",
    icon: Briefcase,
    title: "Corporate & Incentive Tours",
    emoji: "💼",
    description: "Team outings & offsites",
    color: "from-slate-500 to-gray-600",
    bgColor: "bg-slate-50",
  },
]

export default function Home() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />

      {/* Full Screen Hero Carousel */}
      <HeroCarousel />

      {/* Popular Packages Section */}
      <section id="packages" className="bg-gradient-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">Popular Packages</h2>
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            Discover our handpicked selection of trending destinations
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} {...pkg} />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-blue-700 smooth-transition"
            >
              View All Packages <ArrowRight size={20} />
            </Link>
            <Link
              href="/packages/domestic"
              className="inline-flex items-center gap-2 bg-white text-primary border-2 border-primary px-8 py-3 rounded-full font-semibold hover:bg-blue-50 smooth-transition"
            >
              🇮🇳 Domestic
            </Link>
            <Link
              href="/packages/international"
              className="inline-flex items-center gap-2 bg-white text-primary border-2 border-primary px-8 py-3 rounded-full font-semibold hover:bg-blue-50 smooth-transition"
            >
              🌍 International
            </Link>
          </div>
        </div>
      </section>

      {/* Special Packages Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">✨ Special Packages</h2>
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            Curated experiences for every type of traveler
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {specialPackages.map((pkg) => (
              <a
                key={pkg.id}
                href={`https://wa.me/9392562226?text=${encodeURIComponent(`Hi, I'm interested in ${pkg.title}. Please share more details.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-6 rounded-2xl ${pkg.bgColor} hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-200 hover:translate-y-[-4px]`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pkg.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <pkg.icon size={28} />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{pkg.emoji}</span>
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                      {pkg.title}
                    </h3>
                  </div>
                  <p className="text-sm text-foreground/60">{pkg.description}</p>
                  <span className="mt-4 text-primary font-semibold text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Enquire Now <ArrowRight size={16} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Start Your Adventure?</h2>
          <p className="text-lg mb-8 text-blue-50">
            Chat with us on WhatsApp for personalized recommendations and instant booking
          </p>
          <a
            href="https://wa.me/9392562226?text=Hi%20BEONVACATION%2C%20I%27m%20interested%20in%20planning%20my%20next%20trip."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-blue-50 smooth-transition"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
