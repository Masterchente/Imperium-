"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download } from "lucide-react"

export default function PaySuccessPage() {
  const [paymentData] = useState({
    amount: "1000.00",
    recipient: "Jimena Menendez Medina",
    folio: "ENT 333",
    wallet: "Wallet 1",
    description: "Pago Inscripción",
    date: "23/09/2025",
  })

  const handleDownload = () => {
    // Simulate download
    alert("Descargando comprobante...")
  }

  const handleFinish = () => {
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center p-6 space-y-6 mt-8">
        <div className="text-center space-y-4">
          <h1 className="text-xl font-bold text-gray-800">¡ Pago exitoso !</h1>
          <p className="text-gray-600 text-sm">Datos del pago:</p>
        </div>

        {/* Success Icon */}
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
          <div className="grid grid-cols-2 gap-1">
            <div className="w-2 h-2 bg-white"></div>
            <div className="w-2 h-2 bg-white"></div>
            <div className="w-2 h-2 bg-white"></div>
            <div className="w-2 h-2 bg-white"></div>
          </div>
        </div>

        <Card className="w-full max-w-sm bg-gray-50 p-6 rounded-xl space-y-3">
          <div className="text-center space-y-1">
            <p className="text-gray-600 text-sm">Receptor</p>
            <p className="text-green-500 font-medium">{paymentData.recipient}</p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-gray-600 text-sm">Folio</p>
            <p className="text-green-500 font-medium">{paymentData.folio}</p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-gray-600 text-sm">Monto</p>
            <p className="text-green-500 font-medium">${paymentData.amount}</p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-gray-600 text-sm">Wallet</p>
            <p className="text-green-500 font-medium">{paymentData.wallet}</p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-gray-600 text-sm">Descripción</p>
            <p className="text-green-500 font-medium">{paymentData.description}</p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-gray-600 text-sm">Fecha:</p>
            <p className="text-green-500 font-medium">{paymentData.date}</p>
          </div>
        </Card>

        <div className="w-full max-w-sm space-y-3">
          <Button
            onClick={handleDownload}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Descargar</span>
          </Button>

          <Button
            onClick={handleFinish}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
          >
            Concluir
          </Button>
        </div>
      </div>
    </div>
  )
}
