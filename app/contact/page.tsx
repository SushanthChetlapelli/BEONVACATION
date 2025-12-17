"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Create mailto link with form data
    const emailTo = "info@beonvacation.in"
    const subject = encodeURIComponent(formData.subject || "Contact Form Inquiry")
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    
    // Open email client
    window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`
    
    // Show success state
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      // Reset form
      setFormData({ name: "", email: "", subject: "", message: "" })
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000)
    }, 500)
  }

  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <div className="min-h-screen bg-background">
        {/* Hero */}
        <div className="bg-gradient-primary py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-4 text-foreground">Get in Touch</h1>
            <p className="text-lg text-foreground/70">Have questions? We'd love to hear from you</p>
          </div>
        </div>

        {/* Contact Section */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-foreground">Contact Information</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-gradient-primary w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                    <a href="tel:+919392562226" className="text-foreground/70 hover:text-primary smooth-transition">
                      +91 9392562226
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-gradient-primary w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <a
                      href="mailto:info@beonvacation.in"
                      className="text-foreground/70 hover:text-primary smooth-transition"
                    >
                      info@beonvacation.in
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-gradient-primary w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Address</h3>
                    <div className="text-sm text-foreground/70 space-y-3">
                      <div>
                        <p className="font-semibold text-foreground">Branch 1: Corporate Office</p>
                        <p>Flat 3405, The Empire Block C, Candeur 40</p>
                        <p>Sri Rangapuram, Miyapur 500049</p>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Branch 2</p>
                        <p>Ground Floor, ABK Mall</p>
                        <p>Old Bus Depot Road</p>
                        <p>Hanamakonda, Warangal 506001</p>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Timings</p>
                        <p>10 AM - 7 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/9392562226"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 smooth-transition w-fit"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-foreground">Send us a Message</h2>
              
              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-green-700">
                  <CheckCircle size={24} />
                  <div>
                    <p className="font-semibold">Email client opened!</p>
                    <p className="text-sm">Please send the email from your email app to complete your message.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary smooth-transition bg-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary smooth-transition bg-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary smooth-transition bg-white"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary smooth-transition bg-white"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-blue-700 smooth-transition flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    "Opening email..."
                  ) : (
                    <>
                      Send Message <Send size={20} />
                    </>
                  )}
                </button>

                <p className="text-sm text-foreground/60 text-center">
                  Your default email app will open with the message pre-filled to{" "}
                  <span className="font-semibold text-primary">info@beonvacation.in</span>
                </p>
              </form>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
