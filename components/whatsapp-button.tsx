"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const phoneNumber = "5512991015266"
  const message = "Olá! Gostaria de saber mais sobre os serviços da CRIMS0MC0DE."

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse hover:animate-none group"
      size="icon"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="sr-only">Contato via WhatsApp</span>
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-accent rounded-full border-2 border-white animate-ping"></div>
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-accent rounded-full border-2 border-white"></div>
    </Button>
  )
}
