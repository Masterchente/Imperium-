"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Search, Filter } from "lucide-react"

export default function TransactionsPage() {
  const [transactions] = useState([
    {
      id: 1,
      type: "payment",
      amount: "1000.00",
      recipient: "Jimena Menendez Medina",
      description: "Pago Inscripción",
      date: "2025-09-23", // formato ISO para fácil filtrado
      time: "14:30",
      status: "completed",
      folio: "ENT 333",
    },
    {
      id: 2,
      type: "received",
      amount: "590.00",
      sender: "Carlos Rodriguez",
      description: "Pago de servicios",
      date: "2025-09-22",
      time: "10:15",
      status: "completed",
      folio: "REC 445",
    },
    {
      id: 3,
      type: "payment",
      amount: "250.00",
      recipient: "Maria Lopez",
      description: "Transferencia",
      date: "2025-08-21",
      time: "16:45",
      status: "completed",
      folio: "ENT 334",
    },
    {
      id: 4,
      type: "received",
      amount: "1500.00",
      sender: "Ana Martinez",
      description: "Pago de renta",
      date: "2025-07-20",
      time: "09:00",
      status: "completed",
      folio: "REC 446",
    },
  ])

  const [filter, setFilter] = useState("all")
  const [selectedMonth, setSelectedMonth] = useState("all")

  // 🔎 Aplica filtros combinados
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesType = filter === "all" || transaction.type === filter

    if (selectedMonth === "all") return matchesType

    const [year, month] = transaction.date.split("-")
    return matchesType && selectedMonth === `${year}-${month}`
  })

  // 📅 Lista de meses para el select
  const months = [
    { value: "all", label: "Todos" },
    { value: "2025-07", label: "Julio 2025" },
    { value: "2025-08", label: "Agosto 2025" },
    { value: "2025-09", label: "Septiembre 2025" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center border-b">
        <button onClick={() => (window.location.href = "/dashboard")} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="flex-1 text-center text-lg font-medium text-gray-800">
          Historial de Transacciones
        </h1>
      </div>


      {/* Filtros */}
      <div className="bg-white px-4 py-3 border-b space-y-3">
        {/* Tipo de transacción */}
        <div className="flex space-x-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              filter === "all" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFilter("payment")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              filter === "payment" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            Enviados
          </button>
          <button
            onClick={() => setFilter("received")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              filter === "received" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            Recibidos
          </button>
        </div>

        {/* Mes */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Filtrar por mes:</label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          >
            {months.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lista */}
      <div className="p-4 space-y-4">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <Card key={transaction.id} className="bg-white p-4 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === "payment" ? "bg-red-100" : "bg-green-100"
                    }`}
                  >
                    <div
                      className={`w-3 h-3 rounded-full ${
                        transaction.type === "payment" ? "bg-red-500" : "bg-green-500"
                      }`}
                    ></div>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {transaction.type === "payment" ? transaction.recipient : transaction.sender}
                    </p>
                    <p className="text-sm text-gray-500">{transaction.description}</p>
                    <p className="text-xs text-gray-400">
                      {transaction.date} • {transaction.time} • {transaction.folio}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-bold ${
                      transaction.type === "payment" ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {transaction.type === "payment" ? "-" : "+"}${transaction.amount}
                  </p>
                  <p className="text-xs text-gray-400 capitalize">{transaction.status}</p>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <p className="text-center text-gray-500 text-sm">No hay transacciones en este mes.</p>
        )}
      </div>
    </div>
  )
}
