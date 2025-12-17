import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import Link from "next/link"
import Image from "next/image"
import { Calendar, User, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Travel Blogs - BEONVACATION",
  description: "Read travel tips, destination guides, and inspiring stories from our blog.",
}

const blogs = [
  {
    id: 1,
    title: "10 Must-Visit Beaches in India",
    excerpt: "Discover the most beautiful beaches across India, from Goa to Kerala to the Andamans.",
    image: "/beach-india-coast.jpg",
    author: "Raj Kumar",
    date: "Dec 8, 2024",
    category: "Destinations",
  },
  {
    id: 2,
    title: "Budget Travel Tips for Solo Travelers",
    excerpt: "Learn how to travel solo on a budget without compromising on experiences and comfort.",
    image: "/backpacker-solo-travel.jpg",
    author: "Priya Singh",
    date: "Dec 5, 2024",
    category: "Tips",
  },
  {
    id: 3,
    title: "European Summer: A Complete Guide",
    excerpt: "Your ultimate guide to exploring Europe in summer with practical tips and hidden gems.",
    image: "/europe-summer-travel.jpg",
    author: "Alex Johnson",
    date: "Dec 1, 2024",
    category: "Guides",
  },
  {
    id: 4,
    title: "Mountain Trekking: The Best Trails",
    excerpt: "Explore breathtaking mountain trails perfect for adventurers of all skill levels.",
    image: "/mountain-trekking-hiking.jpg",
    author: "Mountain Mike",
    date: "Nov 28, 2024",
    category: "Adventure",
  },
  {
    id: 5,
    title: "Cultural Immersion in Southeast Asia",
    excerpt: "Experience authentic cultures, traditions, and cuisines of Southeast Asia.",
    image: "/southeast-asia-culture.jpg",
    author: "Sophia Lee",
    date: "Nov 25, 2024",
    category: "Culture",
  },
  {
    id: 6,
    title: "Best Hotels & Resorts 2024",
    excerpt: "Luxury stays and budget-friendly accommodations that offer great value.",
    image: "/luxury-hotel-resort.png",
    author: "Emma Wilson",
    date: "Nov 22, 2024",
    category: "Accommodation",
  },
]

export default function BlogsPage() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <div className="min-h-screen bg-background">
        {/* Hero */}
        <div className="bg-gradient-primary py-16">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-4 text-foreground">Travel Blog</h1>
            <p className="text-lg text-foreground/70">Tips, guides, and inspiration for your next adventure</p>
          </div>
        </div>

        {/* Blog Grid */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link key={blog.id} href={`/blogs/${blog.id}`}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-xl smooth-transition hover:translate-y-[-4px] cursor-pointer">
                  {/* Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-muted">
                    <Image
                      src={blog.image || "/placeholder.svg"}
                      alt={blog.title}
                      fill
                      className="object-cover hover:scale-110 smooth-transition"
                    />
                    <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                      {blog.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-bold text-lg mb-2 text-foreground line-clamp-2">{blog.title}</h3>
                    <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{blog.excerpt}</p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-foreground/60 border-t border-border pt-4">
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        <span>{blog.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{blog.date}</span>
                      </div>
                    </div>

                    {/* Read More */}
                    <div className="flex items-center gap-2 text-primary font-semibold mt-4 hover:gap-3 smooth-transition">
                      Read More <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
