"use client"

import { useState } from "react"
import { ImperiumLogo } from "@/components/imperium-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    // Simulate login - redirect to dashboard
    window.location.href = "/dashboard"
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center space-y-6">
          <ImperiumLogo className="w-20 h-20" />
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Input
              type="email"
              placeholder="Usuario o Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500"
            />
            <div className="absolute left-3 top-3 text-gray-400">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
              </svg>
            </div>
          </div>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 pr-12"
            />
            <div className="absolute left-3 top-3 text-gray-400">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="text-right">
            <button className="text-sm text-green-600 hover:text-green-700">¿Olvidaste tu contraseña?</button>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handleLogin}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
          >
            Entrar
          </Button>

          <Button
            onClick={() => (window.location.href = "/auth/register")}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
          >
            Regístrate
          </Button>
        </div>
      </div>
    </div>
  )
}
