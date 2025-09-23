"use client"

import { usePathname } from "next/navigation"
import { Home, CreditCard, QrCode, History, User } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Inicio" },
    { href: "/pay", icon: CreditCard, label: "Pagar" },
    { href: "/receive", icon: QrCode, label: "Recibir" },
    { href: "/transactions", icon: History, label: "Historial" },
    { href: "/profile", icon: User, label: "Perfil" },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <button
                key={item.href}
                onClick={() => (window.location.href = item.href)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg ${
                  isActive ? "text-green-500" : "text-gray-400"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
