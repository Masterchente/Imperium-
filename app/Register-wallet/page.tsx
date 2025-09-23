"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation" // 👈 Importar el router

export default function RegisterWalletPage() {
  const [name, setName] = useState("")
  const [walletUrl, setWalletUrl] = useState("")
  const [walletColor, setWalletColor] = useState("#34D399")
  const router = useRouter() // 👈 inicializamos el router

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Wallet registrada:", { name, walletUrl, walletColor })

    // 👇 Redirige a dashboard
    router.push("/dashboard")
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      {/* Header con logo */}
      <div className="flex items-center space-x-2 mb-40 self-start">
        <Image src="/imperium-logo.png" alt="Imperium Logo" width={50} height={50} />
        <span className="text-sm text-gray-500">Imperium</span>
      </div>

      {/* Contenedor */}
      <div className="w-full max-w-sm bg-white rounded-lg text-center">
        <h1 className="text-2xl font-bold text-[#225b59] mb-6">Registrar Wallet</h1>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-full border border-gray-300 px-4 py-2"
          />

          <Input
            type="url"
            placeholder="URL Wallet"
            value={walletUrl}
            onChange={(e) => setWalletUrl(e.target.value)}
            className="rounded-full border border-gray-300 px-4 py-2"
          />

          <div className="flex items-center space-x-3">
            <label className="text-gray-700 font-medium">Seleccionar color</label>
            <Input
              type="color"
              value={walletColor}
              onChange={(e) => setWalletColor(e.target.value)}
              className="w-16 h-10 p-1 rounded-full border border-gray-300 cursor-pointer"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#34D399] hover:bg-[#059669] text-white font-medium py-2 rounded-full"
          >
            Agregar
          </Button>
        </form>
      </div>
    </div>
  )
}
