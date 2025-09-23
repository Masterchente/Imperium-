"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { supabase } from "@/lib/supabaseClient"
import { format } from "path"

interface Transaction {
  id: number,
  amount: number,
  currency: string,
  type: string,
  created_at: string,
  description: string,
  recipient: string,
  status: string
}

interface FilterMonth {
  value: string,
  label: string
}

function formatCurrency(amount: number, currency: string) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

const monthsSpanish = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [months, setMonths] = useState<FilterMonth[]>([])

  const loadTransactions = async () => {
    const { data: { user } } = await supabase.auth.getUser()

    if(!user?.id) throw new Error("User not Found")

    const { data, error} = await supabase
      .from("transactions")
      .select()
      .order("created_at", { ascending: false })
      .eq("user_id", user.id)

    if (error) throw error

    console.log(data)

    setTransactions(data)
  }

  const loadDates = async () => {
    const { data: { user } } = await supabase.auth.getUser()

    if(!user?.id) throw new Error("User not Found")

    const { data, error} = await supabase
      .from("transactions")
      .select("created_at")
      .eq("user_id", user.id)

    if (error) throw error

    const uniqueMonthYears = new Set<FilterMonth>();

    uniqueMonthYears.add({ value: "all", label: "Todos"})

    data.forEach(transaction => {
      const date = new Date(transaction.created_at);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Mes en formato MM
      const monthYear = `${year}-${month}`;
      const monthIndex = parseInt(month, 10) - 1; // Mes es 1-based, arreglo es 0-based
      const monthYearLabel = `${monthsSpanish[monthIndex]} ${year}`;
      uniqueMonthYears.add({ value: monthYear, label: monthYearLabel});
    });

    const orderedUniqueMonthYears = Array.from(uniqueMonthYears).sort()

    setMonths(orderedUniqueMonthYears)
  }

  useEffect(() => {
    loadTransactions()
    loadDates()
  }, [])

  const [filter, setFilter] = useState("all")
  const [selectedMonth, setSelectedMonth] = useState("all")

  // 🔎 Aplica filtros combinados
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesType = filter === "all" || transaction.type === filter

    if (selectedMonth === "all") return matchesType

    const [year, month, day] = transaction.created_at.split("T")[0].split("-")
    return matchesType && selectedMonth === `${year}-${month}`
  })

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
            onClick={() => setFilter("income")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              filter === "income" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            Enviados
          </button>
          <button
            onClick={() => setFilter("outcome")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              filter === "outcome" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600"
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
                      transaction.type === "income" ? "bg-green-100" : "bg-red-100"
                    }`}
                  >
                    <div
                      className={`w-3 h-3 rounded-full ${
                        transaction.type === "income" ? "bg-green-500" : "bg-red-500"
                      }`}
                    ></div>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {transaction.type === "income" ? transaction.recipient : ""}
                    </p>
                    <p className="text-sm text-gray-500">{transaction.description}</p>
                    <p className="text-xs text-gray-400">
                      {transaction.created_at.split("T")[0]} • {transaction.created_at.split("T")[1]}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-bold ${
                      transaction.type === "income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount, transaction.currency)}
                  </p>
                  <p className="text-xs text-gray-400 capitalize">{transaction.status === "P" ? "Completed" : "Canceled"}</p>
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
