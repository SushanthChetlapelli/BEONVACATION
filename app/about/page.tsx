import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Heart, Target, Zap } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us - BEONVACATION",
  description: "Learn about BEONVACATION and our mission to make travel accessible and memorable.",
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="bg-gradient-primary py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-4 text-foreground">About BEONVACATION</h1>
            <p className="text-lg text-foreground/70">Making travel dreams come true since day one</p>
          </div>
        </div>

        {/* Story Section */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-8 text-foreground text-center">Our Story</h2>
          <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
            BEONVACATION was founded with a simple vision: to make travel accessible, affordable, and unforgettable for
            everyone. We believe that travel is not just about visiting places—it's about creating memories,
            experiencing cultures, and transforming perspectives.
          </p>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Our team of travel enthusiasts works tirelessly to curate the best packages, partner with verified
            accommodations, and provide round-the-clock support to make your journey seamless and joyful.
          </p>
        </section>

        {/* Values Section */}
        <section className="bg-gradient-primary py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-foreground text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Customer First",
                  description:
                    "Your satisfaction is our priority. We go the extra mile to ensure every trip is perfect.",
                },
                {
                  icon: Target,
                  title: "Best Value",
                  description: "Unbeatable prices without compromising on quality. Get more for your money.",
                },
                {
                  icon: Zap,
                  title: "Excellence",
                  description: "From planning to execution, we maintain the highest standards in everything we do.",
                },
              ].map((value, idx) => {
                const Icon = value.icon
                return (
                  <div key={idx} className="bg-white rounded-2xl p-8 shadow-soft text-center">
                    <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={28} className="text-primary" />
                    </div>
                    <h3 className="font-bold text-xl mb-3 text-foreground">{value.title}</h3>
                    <p className="text-foreground/70">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-12 text-foreground text-center">Why Trust Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-soft">
              <h3 className="text-2xl font-bold mb-4 text-primary">10+ Years</h3>
              <p className="text-foreground/70">
                of experience in creating memorable travel experiences for thousands of happy travelers.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-soft">
              <h3 className="text-2xl font-bold mb-4 text-primary">500+ Packages</h3>
              <p className="text-foreground/70">
                carefully curated to offer diverse experiences across domestic and international destinations.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-soft">
              <h3 className="text-2xl font-bold mb-4 text-primary">24/7 Support</h3>
              <p className="text-foreground/70">
                Our dedicated team is always ready to help you before, during, and after your travels.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-soft">
              <h3 className="text-2xl font-bold mb-4 text-primary">Verified Partners</h3>
              <p className="text-foreground/70">
                We work only with trusted hotels, tour operators, and service providers for your peace of mind.
              </p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
