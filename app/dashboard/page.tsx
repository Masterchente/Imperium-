"use client"

import { useState } from "react"
import { ImperiumLogo } from "@/components/imperium-logo"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, Settings, User, Edit, Trash2, Plus } from "lucide-react"

export default function DashboardPage() {
  const [wallets] = useState([
    { id: 1, name: "Wallet 1", balance: "MXN$ 590", color: "bg-gray-100" },
    { id: 2, name: "Wallet 2", balance: "MXN$ 10", color: "bg-yellow-100" },
  ])

  const [transactions] = useState([
    { id: 1, amount: "MXN$ 590", type: "income", color: "text-green-600" },
    { id: 2, amount: "MXN$ 10", type: "income", color: "text-green-600" },
    { id: 3, amount: "MXN$ 1500", type: "expense", color: "text-red-600" },
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b">
        <div className="flex items-center space-x-3">
          <ImperiumLogo className="w-8 h-8" />
          <span className="text-gray-400 text-sm">Imperium</span>
        </div>
        <div className="flex items-center space-x-3">
          <Search className="w-5 h-5 text-gray-400" />
          <Settings className="w-5 h-5 text-gray-400" />
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Add Wallet Section */}
        <Card className="bg-gray-200 p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                <Plus className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium text-gray-700">Agregar Wallet</span>
            </div>
            <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" />
            </div>
          </div>
        </Card>

        {/* Wallets */}
        <div className="space-y-3">
          {wallets.map((wallet) => (
            <Card key={wallet.id} className={`${wallet.color} p-4 rounded-xl`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">{wallet.id}</span>
                  </div>
                  <span className="font-medium text-gray-700">{wallet.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Edit className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Editar</span>
                  <Trash2 className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Borrar</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => (window.location.href = "/pay")}
            className="bg-white border-2 border-green-200 text-gray-700 hover:bg-green-50 p-6 rounded-xl flex flex-col items-center space-y-2"
          >
            <div className="w-12 h-12 border-2 border-green-500 rounded-lg flex items-center justify-center">
              <div className="grid grid-cols-2 gap-1">
                <div className="w-2 h-2 border border-green-500"></div>
                <div className="w-2 h-2 border border-green-500"></div>
                <div className="w-2 h-2 border border-green-500"></div>
                <div className="w-2 h-2 border border-green-500"></div>
              </div>
            </div>
            <span className="font-medium">Pagar</span>
          </Button>

          <Button
            onClick={() => (window.location.href = "/receive")}
            className="bg-white border-2 border-green-200 text-gray-700 hover:bg-green-50 p-6 rounded-xl flex flex-col items-center space-y-2"
          >
            <div className="w-12 h-12 border-2 border-green-500 rounded-lg flex items-center justify-center">
              <div className="grid grid-cols-2 gap-1">
                <div className="w-2 h-2 bg-green-500"></div>
                <div className="w-2 h-2 bg-green-500"></div>
                <div className="w-2 h-2 bg-green-500"></div>
                <div className="w-2 h-2 bg-green-500"></div>
              </div>
            </div>
            <span className="font-medium">Recibir</span>
          </Button>
        </div>

        {/* News Section */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-700">Noticias para ti</h3>
          <Card className="bg-gradient-to-r from-blue-400 to-blue-600 p-4 rounded-xl text-white relative overflow-hidden">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-yellow-400 rounded"></div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Adquiere tu Iphone 17 a6</p>
                <p className="text-xs opacity-90">meses sin intereses con</p>
                <p className="text-xs font-bold">IMPERIUM</p>
              </div>
            </div>
            <div className="absolute bottom-2 right-2">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1 rounded">
                Leer más
              </Button>
            </div>
            <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-8 -mt-8"></div>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-700">Últimos movimientos</h3>
            <button onClick={() => (window.location.href = "/transactions")} className="text-sm text-gray-500">
              {">"}
            </button>
          </div>
          <Card className="bg-white p-4 rounded-xl space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className={`font-medium ${transaction.color}`}>{transaction.amount}</span>
              </div>
            ))}
          </Card>
        </div>

        {/* Decorative coins */}
        <div className="fixed bottom-4 right-4 flex space-x-2">
          <div className="w-12 h-12 bg-yellow-400 rounded-full opacity-80"></div>
          <div className="w-8 h-8 bg-yellow-300 rounded-full opacity-60 mt-2"></div>
        </div>
      </div>
    </div>
  )
}
