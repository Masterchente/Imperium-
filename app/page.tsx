"use client"

import { useState, useEffect } from "react"
import { ImperiumLogo } from "@/components/imperium-logo"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white via-green-50 to-green-200">
        <div className="flex flex-col items-center space-y-8">
          <ImperiumLogo className="w-24 h-24" />
          <h1 className="text-3xl font-bold text-gray-800 tracking-wide">IMPERIUM</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white via-green-50 to-green-200 p-6">
      <div className="flex flex-col items-center space-y-8 text-center max-w-sm">
        <ImperiumLogo className="w-20 h-20" />

        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-gray-800">BIENVENIDO A IMPERIUM</h1>
          <p className="text-gray-600 text-sm leading-relaxed">Scan → Paga → Listo</p>
          <p className="text-gray-600 text-sm leading-relaxed">La seguridad del banco con la rapidez del cash</p>
        </div>

        <Button
          className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
          onClick={() => (window.location.href = "/auth/login")}
        >
          Comenzar
        </Button>
      </div>
    </div>
  )
}
