"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"

export default function RegisterWalletPage() {
  const [name, setName] = useState("")
  const [walletUrl, setWalletUrl] = useState("")
  const [walletColor, setWalletColor] = useState("#34D399")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // 👇 obtener usuario autenticado
      const { data: { user }, error: userError } = await supabase.auth.getUser()

      if (userError || !user) {
        alert("Debes iniciar sesión para registrar una wallet")
        setLoading(false)
        return
      }

      // 👇 insertar wallet directamente con user.id
      const { error } = await supabase.from("wallets").insert([
        {
          user_id: user.id,  // 👈 usamos el UUID de Supabase Auth
          name,
          url: walletUrl,
          color: walletColor,
        },
      ])

      if (error) {
        console.error("Error al registrar wallet:", error)
        alert("Hubo un error al registrar la wallet")
      } else {
        alert("Wallet registrada con éxito")
        router.push("/dashboard")
      }
    } catch (err) {
      console.error("Error inesperado:", err)
      alert("Error inesperado al registrar la wallet")
    } finally {
      setLoading(false)
    }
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-full border border-gray-300 px-4 py-2"
          />

          <Input
            type="text"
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
            disabled={loading}
            className="w-full bg-[#34D399] hover:bg-[#059669] text-white font-medium py-2 rounded-full"
          >
            {loading ? "Agregando..." : "Agregar"}
          </Button>
        </form>
      </div>
    </div>
  )
}
