"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Share, Download } from "lucide-react"
import { useSearchParams } from "next/navigation"

export default function ReceiveQRPage() {
  const searchParams = useSearchParams()
  const amount = searchParams.get("amount") || "1000.00"
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins} minutos`
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Código QR de Pago - IMPERIUM",
        text: `Pagar $${amount} con IMPERIUM`,
        url: window.location.href,
      })
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href)
      alert("Enlace copiado al portapapeles")
    }
  }

  const handleDownload = () => {
    // Simulate QR code download
    alert("Descargando código QR...")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button onClick={() => (window.location.href = "/receive")} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-medium text-teal-600">Recibir</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 space-y-6 mt-8">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold text-gray-800">¡ Generado con éxito !</h1>
          <p className="text-gray-600 text-sm">Código QR</p>
          <p className="text-gray-600 text-sm">Expira en {formatTime(timeLeft)}</p>
        </div>

        {/* QR Code */}
        <div className="w-64 h-64 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center">
          <div className="w-56 h-56 bg-white">
            {/* QR Code Pattern */}
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Corner squares */}
              <rect x="10" y="10" width="30" height="30" fill="black" />
              <rect x="15" y="15" width="20" height="20" fill="white" />
              <rect x="20" y="20" width="10" height="10" fill="black" />

              <rect x="160" y="10" width="30" height="30" fill="black" />
              <rect x="165" y="15" width="20" height="20" fill="white" />
              <rect x="170" y="20" width="10" height="10" fill="black" />

              <rect x="10" y="160" width="30" height="30" fill="black" />
              <rect x="15" y="165" width="20" height="20" fill="white" />
              <rect x="20" y="170" width="10" height="10" fill="black" />

              {/* Data pattern */}
              {Array.from({ length: 15 }, (_, i) =>
                Array.from({ length: 15 }, (_, j) => {
                  const shouldFill = (i + j) % 3 === 0 || (i * j) % 4 === 0
                  return shouldFill ? (
                    <rect key={`${i}-${j}`} x={50 + i * 8} y={50 + j * 8} width="6" height="6" fill="black" />
                  ) : null
                }),
              )}

              {/* Center logo area */}
              <rect x="85" y="85" width="30" height="30" fill="white" stroke="black" strokeWidth="2" />
              <g transform="translate(100, 100)">
                <rect x="-8" y="-8" width="16" height="16" fill="#10b981" rx="2" />
                <rect x="-6" y="-6" width="12" height="12" fill="white" rx="1" />
                <rect x="-4" y="-4" width="8" height="8" fill="#10b981" rx="1" />
              </g>
            </svg>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <Button
            onClick={handleShare}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl flex items-center justify-center space-x-2"
          >
            <Share className="w-4 h-4" />
            <span>Compartir</span>
          </Button>

          <Button
            onClick={handleDownload}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Descargar</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
