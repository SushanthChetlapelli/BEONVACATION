import Link from "next/link"
import { MapPin, Mail, Phone, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gradient-primary border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 
              className="text-xl mb-4 tracking-wide text-blue-600"
              style={{ 
                fontFamily: 'var(--font-playfair), Georgia, serif',
                fontWeight: 600,
              }}
            >
              BEONVACATION
            </h3>
            <p className="text-sm text-foreground/70">
              Making travel dreams come true with trusted packages and unbeatable prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "All Packages", href: "/packages" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-foreground/70 hover:text-primary smooth-transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <a href="tel:+919392562226" className="text-foreground/70 hover:text-primary smooth-transition">
                  +91 9392562226
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <a
                  href="mailto:info@beonvacation.in"
                  className="text-foreground/70 hover:text-primary smooth-transition"
                >
                  info@beonvacation.in
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div className="text-foreground/70 text-xs">
                  <p className="font-semibold">Branch 1: Corporate Office</p>
                  <p>Flat 3405, The Empire Block C, Candeur 40</p>
                  <p>Sri Rangapuram, Miyapur 500049</p>
                  <p className="font-semibold mt-2">Branch 2: Ground Floor</p>
                  <p>ABK Mall, Old Bus Depot Road</p>
                  <p>Hanamakonda, Warangal 506001</p>
                  <p className="font-semibold mt-2">Timings: 10 AM - 7 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/beonvacation?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary/10 text-primary hover:bg-primary hover:text-white p-2 rounded-lg smooth-transition"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 text-center text-sm text-foreground/60">
          <p>&copy; 2025 BEONVACATION. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
