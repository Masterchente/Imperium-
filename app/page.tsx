"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  // --- Pantalla de Splash ---
  if (showSplash) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white">
        <div className="flex flex-col items-center space-y-16">
          <Image
            src="/imperium-logo.png" // 👈 Logo con letras
            alt="Imperium Logo"
            width={200}
            height={200}
            priority
          />
        </div>
      </div>
    )
  }

  // --- Pantalla principal ---
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-white p-6 overflow-hidden">
      
      {/* Burbujas decorativas */}
      <div className="absolute top-0 left-0 w-full flex justify-center overflow-hidden">
        <div className="w-52 h-52 bg-[#DCF8E4] rounded-full -mt-24 -ml-10"></div>
        <div className="w-52 h-52 bg-[#B0F1CE] rounded-full -mt-24 -ml-10"></div>
        <div className="w-52 h-52 bg-[#779CAB] rounded-full -mt-24 -mr-20"></div>
      </div>

      {/* Contenido */}
      <div className="flex flex-col items-center space-y-3 text-center max-w-sm z-10">
        <Image
          src="/logo_sin_letra.png" // 👈 Logo sin letras
          alt="Imperium Logo"
          width={240}
          height={240}
          priority
        />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">BIENVENIDO A IMPERIUM</h1>
          <p className="text-gray-600 text-base leading-relaxed">Scan → Paga → Listo</p>
          <p className="text-gray-600 text-lg leading-relaxed font-medium">
            La seguridad del banco con la rapidez del cash
          </p>
        </div>

        <Button
          className="w-full bg-[#34D399] hover:bg-[#059669] text-white font-medium py-2 rounded-xl"
          onClick={() => (window.location.href = "/auth/login")}
        >
          Comenzar
        </Button>
      </div>
    </div>
  )
}
