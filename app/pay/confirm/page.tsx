"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function PayConfirmPage() {
  const [paymentData] = useState({
    amount: "1000.00",
    recipient: "Jimena Menendez Medina",
    wallet: "Wallet 1",
    description: "Pago Inscripción",
    date: "23/09/2025",
  })

  const handleConfirmPayment = () => {
    // Simulate payment processing - redirect to success
    window.location.href = "/pay/success"
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center p-6 space-y-8 mt-8">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold text-gray-800">¡ IMPORTANTE !</h1>
          <p className="text-gray-600 text-sm">Verifica si la cantidad y los datos son correctos</p>
        </div>

        <div className="text-center space-y-2">
          <p className="text-gray-600 text-sm">Monto</p>
          <p className="text-3xl font-bold text-gray-800">$ {paymentData.amount}</p>
        </div>

        <Card className="w-full max-w-sm bg-gray-50 p-6 rounded-xl space-y-4">
          <div className="text-center space-y-1">
            <p className="text-gray-600 text-sm">Receptor</p>
            <p className="text-green-500 font-medium">{paymentData.recipient}</p>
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

        <Button
          onClick={handleConfirmPayment}
          className="w-full max-w-sm bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
        >
          Aceptar
        </Button>
      </div>
    </div>
  )
}
