"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    setError(null)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      setError(error.message)
    } else {
      // ✅ Login correcto, redirige al dashboard
      window.location.href = "/dashboard"
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FFF9F7] px-6">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="flex justify-center mb-15">
          <img src="/logo_sin_letra.png" alt="Imperium Logo" className="w-48 h-48" />
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Usuario o Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-full bg-white text-gray-800 placeholder-gray-400 focus:border-green-400 focus:ring-1 focus:ring-green-400"
          />

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-full bg-white text-gray-800 placeholder-gray-400 focus:border-green-400 focus:ring-1 focus:ring-green-400 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
        </div>

        {/* Botones */}
        <div className="space-y-3">
          <Button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-[#2EE59D] hover:bg-[#24cd8c] text-white font-semibold text-lg py-3 rounded-full shadow-md"
          >
            {loading ? "Ingresando..." : "Entrar"}
          </Button>

          <Button
            onClick={() => (window.location.href = "/auth/register")}
            className="w-full bg-[#2EE59D] hover:bg-[#24cd8c] text-white font-semibold text-lg py-3 rounded-full shadow-md"
          >
            Regístrate
          </Button>
        </div>
      </div>
    </div>
  )
}
