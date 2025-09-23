"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

export default function ReceivePage() {
  const [amount, setAmount] = useState("")
  const [showKeyboard, setShowKeyboard] = useState(false)

  const handleAmountChange = (value: string) => {
    setAmount(value)
  }

  const handleKeyPress = (key: string) => {
    if (key === "⌫") {
      setAmount(amount.slice(0, -1))
    } else if (key === "ACEPTAR") {
      // Generate QR code
      window.location.href = `/receive/qr?amount=${amount}`
    } else {
      setAmount(amount + key)
    }
  }

  const keyboardKeys = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["z", "x", "c", "v", "b", "n", "m", "⌫"],
    ["ABC", "space", "return"],
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button onClick={() => (window.location.href = "/dashboard")} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-medium text-teal-600">Recibir</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 space-y-8 mt-8">
        <div className="text-center space-y-2">
          <h2 className="text-xl font-medium text-gray-800">Ingresa el Monto</h2>
          <h2 className="text-xl font-medium text-gray-800">a cobrar</h2>
        </div>

        <div className="text-center">
          <p className="text-4xl font-bold text-gray-800">$ {amount || "1000.00"}</p>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <div className="relative">
            <Input
              placeholder="Wallet de destino"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500"
              readOnly
            />
            <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-1 rounded-lg">
              ACEPTAR
            </Button>
          </div>

          <div className="relative">
            <Input
              placeholder="Descripción (opcional)"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500"
              readOnly
            />
            <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-1 rounded-lg">
              ACEPTAR
            </Button>
          </div>
        </div>

        {/* Virtual Keyboard */}
        <div className="w-full max-w-sm bg-gray-200 rounded-xl p-4 space-y-2">
          <div className="text-center text-sm text-gray-600 mb-2">"The" the to</div>
          {keyboardKeys.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center space-x-1">
              {row.map((key) => (
                <button
                  key={key}
                  onClick={() => handleKeyPress(key)}
                  className={`px-3 py-2 rounded text-sm font-medium ${
                    key === "space"
                      ? "flex-1 bg-white text-gray-800"
                      : key === "ABC" || key === "return"
                        ? "bg-gray-400 text-white"
                        : "bg-white text-gray-800"
                  }`}
                >
                  {key === "space" ? "space" : key === "return" ? "return" : key}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-4 text-gray-600">
          <span className="text-2xl">😊</span>
          <span className="text-2xl">🎤</span>
        </div>
      </div>
    </div>
  )
}
