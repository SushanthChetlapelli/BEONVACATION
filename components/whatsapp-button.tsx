"use client"

import { MessageCircle } from "lucide-react"

interface WhatsAppButtonProps {
  message?: string
  packageName?: string
}

export function WhatsAppButton({ message, packageName }: WhatsAppButtonProps) {
  const phoneNumber = "9392562226"
  const defaultMessage = packageName
    ? `Hi, I'm interested in booking the ${packageName} package.`
    : "Hi, I'm interested in booking a travel package. Can you help me?"

  const finalMessage = message || defaultMessage
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(finalMessage)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl smooth-transition animate-bounce"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  )
}
