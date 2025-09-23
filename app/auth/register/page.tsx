"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    edad: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRegister = async () => {
    if (formData.password !== formData.confirmPassword) {
      alert("Las contraseñas no coinciden")
      return
    }

    setLoading(true)

    try {
      // 1. Crear usuario en Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      })

      if (authError) {
        alert(authError.message)
        setLoading(false)
        return
      }

      const user = authData.user
      if (!user) {
        alert("No se pudo crear el usuario")
        setLoading(false)
        return
      }

      // 2. Guardar info extra en la tabla users
      const { error: insertError } = await supabase.from("users").insert([
        {
          id: user.id, // relacionar con auth.users
          nombre: formData.nombre,
          apellidos: formData.apellidos,
          edad: parseInt(formData.edad),
        },
      ])

      if (insertError) {
        console.error(insertError)
        alert("Error al guardar datos adicionales")
        setLoading(false)
        return
      }

      alert("Usuario registrado con éxito 🎉")
      router.push("/auth/login")
    } catch (err) {
      console.error(err)
      alert("Error inesperado en el registro")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <img src="/logo_sin_letra.png" alt="Imperium Logo" className="w-48 h-48" />
        </div>

        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={(e) => handleInputChange("nombre", e.target.value)}
          />
          <Input
            type="text"
            placeholder="Apellidos"
            value={formData.apellidos}
            onChange={(e) => handleInputChange("apellidos", e.target.value)}
          />
          <Input
            type="number"
            placeholder="Edad"
            value={formData.edad}
            onChange={(e) => handleInputChange("edad", e.target.value)}
          />
          <Input
            type="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
          />

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="relative">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirme su contraseña"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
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
          disabled={loading}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl"
        >
          {loading ? "Registrando..." : "Regístrate"}
        </Button>

        <div className="text-center">
          <button
            onClick={() => router.push("/auth/login")}
            className="text-sm text-gray-600 hover:text-green-600"
          >
            ¿Ya tienes cuenta?{" "}
            <span className="text-green-500 font-medium hover:text-green-600">Inicia Ahora</span>
          </button>
        </div>
      </div>
    </div>
  )
}
