"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function PayConfirmPage() {
  const [paymentData] = useState({
    amount: "1000.00",
    recipient: "Jimena Menendes Medina",
    wallet: "Wallet 1",
    description: "inscripción",
    date: "23/09/2025",
  })

  const handleConfirmPayment = () => {
    // Simulate payment processing - redirect to success
    window.location.href = "/pay/success"
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-lg font-bold text-black">¡IMPORTANTE!</h1>
          <p className="text-gray-600 text-sm">Verifica si la cantidad y los datos son correctos</p>
        </div>

        {/* Amount Section */}
        <div className="text-center space-y-1">
          <p className="text-gray-600 text-sm">Monto</p>
          <p className="text-4xl font-bold text-black">${paymentData.amount}</p>
        </div>

        {/* Details Card */}
        <Card className="bg-gray-50 p-5 rounded-2xl space-y-4 border-0 shadow-sm">
          <div className="flex justify-between items-start">
            <p className="text-gray-600 text-sm">Receptor</p>
            <p className="text-green-600 font-medium text-sm text-right max-w-[60%]">{paymentData.recipient}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Wallet</p>
            <p className="text-green-600 font-medium text-sm">{paymentData.wallet}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Descripción</p>
            <p className="text-green-600 font-medium text-sm">{paymentData.description}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Fecha:</p>
            <p className="text-green-600 font-medium text-sm">{paymentData.date}</p>
          </div>
        </Card>

        {/* Accept Button */}
        <Button
          onClick={handleConfirmPayment}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl text-base"
        >
          Aceptar
        </Button>
      </div>
    </div>
  )
}