"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function PayPage() {
  const [isScanning, setIsScanning] = useState(true)

  const handleScanComplete = () => {
    // Simulate QR scan completion - redirect to confirmation
    window.location.href = "/pay/confirm"
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button onClick={() => (window.location.href = "/dashboard")} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-medium text-gray-800">Pagar</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 space-y-8 mt-8">
        <div className="text-center space-y-2">
          <h2 className="text-xl font-medium text-gray-800">Escanear código QR</h2>
          <p className="text-gray-600 text-sm">Introduce el Código para pagar</p>
        </div>

        {/* QR Scanner Frame */}
        <div className="relative w-64 h-64 border-4 border-green-500 rounded-2xl bg-gray-50 flex items-center justify-center">
          <div className="absolute inset-4 border-2 border-dashed border-green-300 rounded-xl"></div>

          {/* Corner brackets */}
          <div className="absolute top-2 left-2 w-8 h-8 border-l-4 border-t-4 border-green-500 rounded-tl-lg"></div>
          <div className="absolute top-2 right-2 w-8 h-8 border-r-4 border-t-4 border-green-500 rounded-tr-lg"></div>
          <div className="absolute bottom-2 left-2 w-8 h-8 border-l-4 border-b-4 border-green-500 rounded-bl-lg"></div>
          <div className="absolute bottom-2 right-2 w-8 h-8 border-r-4 border-b-4 border-green-500 rounded-br-lg"></div>

          {/* Scanning line animation */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-1 bg-green-500 opacity-50 animate-pulse"></div>
          </div>

          {/* Camera icon */}
          <div className="text-gray-400">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.414-1.414A1 1 0 0011.586 3H8.414a1 1 0 00-.707.293L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        <Button
          onClick={handleScanComplete}
          className="w-full max-w-sm bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
        >
          Leer código QR
        </Button>
      </div>
    </div>
  )
}
