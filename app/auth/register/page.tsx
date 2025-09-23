"use client"

import { useState } from "react"
import { ImperiumLogo } from "@/components/imperium-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    edad: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRegister = () => {
    // Simulate registration - redirect to login
    window.location.href = "/auth/login"
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <ImperiumLogo className="w-16 h-16" />
        </div>

        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={(e) => handleInputChange("nombre", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500"
          />

          <Input
            type="text"
            placeholder="Apellidos"
            value={formData.apellidos}
            onChange={(e) => handleInputChange("apellidos", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500"
          />

          <Input
            type="number"
            placeholder="Edad"
            value={formData.edad}
            onChange={(e) => handleInputChange("edad", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500"
          />

          <Input
            type="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500"
          />

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Min de 8 caracteres</span>
            <div className="flex items-center space-x-2">
              <input type="checkbox" className="rounded border-gray-300" />
              <span className="text-gray-600">Mostrar</span>
            </div>
          </div>

          <div className="relative">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirme su contraseña"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <Button
          onClick={handleRegister}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
        >
          Regístrate
        </Button>

        <div className="text-center">
          <button
            onClick={() => (window.location.href = "/auth/login")}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            Ya tiene cuenta? Inicia Ahora
          </button>
        </div>
      </div>
    </div>
  )
}
