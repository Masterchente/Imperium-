"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"
import { supabase } from "@/lib/supabaseClient"

export default function PayConfirmPage() {
  const [paymentData, setPaymentData] = useState({
    amount: "1000.00",
    description: "inscripción",
    date: "23/09/2025",
  })

  const [selectedWallet, setSelectedWallet] = useState("")
  const [showWalletDropdown, setShowWalletDropdown] = useState(false)
  const [userWallets, setUserWallets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [submitLoading, setSubmitLoading] = useState(false)

  // Fetch user wallets
  useEffect(() => {
    const fetchWallets = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          alert("Debes iniciar sesión")
          return
        }

        const { data, error } = await supabase
          .from("wallets")
          .select("*")
          .eq("user_id", user.id)

        if (error) {
          console.error("Error al traer wallets:", error)
        } else {
          setUserWallets(data || [])
        }
      } catch (err) {
        console.error("Error inesperado:", err)
      } finally {
        setLoading(false)
      }
    }

    const localStorageDataQR = localStorage.getItem('scannedQRData')
    const dataQR = JSON.parse(localStorageDataQR)

    setPaymentData({
      amount: parseFloat(dataQR?.amount).toFixed(2),
      description: dataQR?.description,
      date: dataQR?.created_at.split("T")[0].replaceAll("-", "/"),
      created_at: dataQR?.created_at
    })

    fetchWallets()
  }, [])

  const selectedWalletData = userWallets.find(w => w.id.toString() === selectedWallet)

  const handleConfirmPayment = async () => {
    if (!selectedWallet) {
      alert("Por favor, selecciona una wallet para confirmar el pago")
      return
    }

    setSubmitLoading(true)

    try {
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        alert("Debes iniciar sesión")
        throw new Error("Debes Iniciar sesion")
      }

      const { data, error } = await supabase
        .from("transactions")
        .insert({
          user_id: user.id,
          wallet_id: selectedWallet,
          amount: paymentData?.amount,
          type: "outcome",
          created_at: paymentData?.created_at,
          recipient: "User",
          description: paymentData?.description,
          status: "P",
          currency: "USD"
        })

      if(error) throw error
    } catch (error) {
      alert("No se pudo registrar la transaccion")
      throw error
    }

    setSubmitLoading(false)

    // Simulate payment processing - redirect to success
    window.location.href = "/pay/success"
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-lg font-bold text-black">¡IMPORTANTE!</h1>
          <p className="text-gray-600 text-sm">Verifica si la cantidad y los datos son correctos</p>
        </div>

        {/* Amount Section */}
        <div className="text-center space-y-1">
          <p className="text-gray-600 text-sm">Monto</p>
          <p className="text-4xl font-bold text-black">${paymentData.amount}</p>
        </div>

        {/* Details Card */}
        <Card className="bg-gray-50 p-5 rounded-2xl space-y-4 border-0 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Descripción</p>
            <p className="text-green-600 font-medium text-sm">{paymentData.description}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Fecha:</p>
            <p className="text-green-600 font-medium text-sm">{paymentData.date}</p>
          </div>
        </Card>

        {/* Wallet Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-600">Selecciona Wallet para Pago</label>

          {/* Dropdown para seleccionar wallet */}
          <div className="relative">
            <button
              onClick={() => setShowWalletDropdown(!showWalletDropdown)}
              className="w-full flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200 hover:border-green-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                {selectedWalletData ? (
                  <>
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-xs font-bold" style={{ color: '#32DE8A' }}>
                        {selectedWalletData.type}
                      </span>
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-gray-800">{selectedWalletData.name}</div>
                      <div className="text-xs text-gray-500 font-mono">{selectedWalletData.address}</div>
                    </div>
                  </>
                ) : (
                  <span className="text-gray-500">Selecciona una wallet</span>
                )}
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showWalletDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown menu */}
            {showWalletDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
                {loading ? (
                  <div className="p-3 text-center text-gray-500">
                    Cargando wallets...
                  </div>
                ) : userWallets.length === 0 ? (
                  <div className="p-3 text-center text-gray-500">
                    No tienes wallets registradas.
                    <button
                      onClick={() => window.location.href = '/Register-wallet'}
                      className="block w-full mt-2 text-green-600 hover:text-green-800 font-medium"
                    >
                      Agregar una wallet
                    </button>
                  </div>
                ) : (
                  userWallets.map((wallet) => (
                    <button
                      key={wallet.id}
                      onClick={() => {
                        setSelectedWallet(wallet.id.toString())
                        setShowWalletDropdown(false)
                      }}
                      className="w-full flex items-center gap-3 p-3 hover:bg-green-50 transition-colors first:rounded-t-xl last:rounded-b-xl"
                    >
                      <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: wallet.color || '#32DE8A' }}>
                        <span className="text-xs font-bold text-white">
                          {wallet.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-800">{wallet.name}</div>
                        <div className="text-xs text-gray-500 font-mono">{wallet.url}</div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Accept Button */}
        <Button
          onClick={handleConfirmPayment}
          disabled={!selectedWallet}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitLoading ? "Confirmando" : "Aceptar"}
        </Button>
      </div>
    </div>
  )
}