"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Copy, CheckCircle, QrCode, Wallet, ChevronDown } from "lucide-react"
import { supabase } from "@/lib/supabaseClient"

export default function ReceivePage() {
  const [amount, setAmount] = useState("0.00")
  const [selectedWallet, setSelectedWallet] = useState("")
  const [description, setDescription] = useState("")
  const [copied, setCopied] = useState(false)
  const [showWalletDropdown, setShowWalletDropdown] = useState(false)
  const [userWallets, setUserWallets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [debugInfo, setDebugInfo] = useState("")

  // 🔹 Obtener wallets reales del usuario autenticado
  useEffect(() => {
    const fetchWallets = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        console.log("🔐 Usuario autenticado:", user?.id)
        setDebugInfo(prev => prev + `🔐 Usuario: ${user?.id || 'NO AUTENTICADO'}\n`)
        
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
          setDebugInfo(prev => prev + `❌ Error BD: ${error.message}\n`)
        } else {
          console.log("🔍 Wallets obtenidas de la BD:", data)
          setDebugInfo(prev => prev + `✅ Wallets encontradas: ${data?.length || 0}\n`)
          setDebugInfo(prev => prev + `📋 Wallets: ${JSON.stringify(data, null, 2)}\n`)
          setUserWallets(data || [])
        }
      } catch (err) {
        console.error("Error inesperado:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchWallets()
  }, [])

  const handleGenerateQR = async () => {
  setDebugInfo(prev => prev + `🎯 Generando QR...\n`)
  setDebugInfo(prev => prev + `💰 Amount: ${amount}\n`)
  setDebugInfo(prev => prev + `🔑 Selected ID: ${selectedWallet}\n`)
  setDebugInfo(prev => prev + `📚 Wallets total: ${userWallets.length}\n`)

  if (!amount || parseFloat(amount) <= 0) {
    setDebugInfo(prev => prev + `❌ Monto inválido\n`)
    alert("Por favor, ingresa un monto válido")
    return
  }

  const wallet = userWallets.find(w => {
    const match = w.id.toString() === selectedWallet
    setDebugInfo(prev => prev + `🔍 ${w.id} vs ${selectedWallet} = ${match}\n`)
    return match
  })
  
  setDebugInfo(prev => prev + `🎯 Wallet encontrada: ${wallet ? 'SÍ' : 'NO'}\n`)
  
  if (!wallet) {
    setDebugInfo(prev => prev + `❌ No se encontró la wallet\n`)
    alert("Por favor, selecciona una wallet válida")
    return
  }

  try {
    const response = await fetch("/api/generate-payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount,
        description: description || "Pago generado desde Imperium",
        walletUrl: wallet.url || "https://wallet.interledger-test.dev/",
        apiKey: wallet.api_key
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("❌ Error al generar el pago:", errorText)
      alert("Hubo un error al generar el código QR")
      return
    }

    const result = await response.json()
    console.log("✅ Payment generado:", result.paymentUrl)

    const params = new URLSearchParams({
      qr: result.paymentUrl,
      amount,
      wallet: wallet.name,
      description: description || "",
      walletAddress: wallet.url,
      walletType: "CRYPTO"
    })

    window.location.href = `/receive/qr?${params.toString()}`
  } catch (error) {
    console.error("❌ Error en la solicitud:", error)
    alert("No se pudo conectar al servidor de pagos")
  }
}

  const handleCopyWallet = () => {
    const wallet = userWallets.find(w => w.id.toString() === selectedWallet)
    if (wallet) {
      navigator.clipboard.writeText(wallet.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const formatAmount = (value: string) => {
    const formatted = value.replace(/[^\d.]/g, '')
    const parts = formatted.split('.')
    if (parts.length > 2) return parts[0] + '.' + parts.slice(1).join('')
    return formatted
  }

  const selectedWalletData = userWallets.find(w => w.id.toString() === selectedWallet)

  return (
    <div className="min-h-screen bg-white">
      
      <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r from-white to-green-50">
        <button 
          onClick={() => (window.location.href = "/dashboard")} 
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold" style={{ color: '#32DE8A' }}>Recibir Pago</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 space-y-8 mt-4">
        
        {/* Panel de Debug - Temporal */}
        {debugInfo && (
          <div className="w-full max-w-sm bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <h3 className="text-xs font-bold text-yellow-800 mb-2">🐛 Debug Info:</h3>
            <pre className="text-xs text-yellow-700 whitespace-pre-wrap overflow-auto max-h-32">
              {debugInfo}
            </pre>
            <button 
              onClick={() => setDebugInfo("")}
              className="text-xs text-yellow-600 hover:text-yellow-800 mt-2"
            >
              Limpiar logs
            </button>
          </div>
        )}
        
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-green-50 flex items-center justify-center mb-2">
            <QrCode className="w-8 h-8" style={{ color: '#32DE8A' }} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Ingresa el Monto a Cobrar</h2>
          <p className="text-gray-500 text-sm">El destinatario escaneará el código QR para pagarte</p>
        </div>

        {/* Monto editable */}
        <div className="text-center w-full max-w-sm relative">
          <span className="text-4xl font-bold text-gray-500 absolute left-0 top-3">$</span>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(formatAmount(e.target.value))}
            className="text-5xl font-bold text-gray-800 bg-transparent outline-none text-center w-full pl-8"
            placeholder="0.00"
          />
          <div className="w-24 h-1 mx-auto mt-2 rounded-full" style={{ backgroundColor: '#32DE8A' }}></div>
        </div>

        {/* Sección de información */}
        <div className="w-full max-w-sm space-y-6 bg-gray-50 rounded-2xl p-6">
          {/* Selección de Wallet mejorada */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Wallet className="w-4 h-4" style={{ color: '#32DE8A' }} />
              Wallet de destino
            </label>
            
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
                          console.log("🔍 Seleccionando wallet:", wallet.id, "Tipo:", typeof wallet.id)
                          setDebugInfo(prev => prev + `🔄 Seleccionada: ${wallet.name} (ID: ${wallet.id})\n`)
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

          {/* Descripción */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-600">Descripción (opcional)</label>
            <div className="flex items-center p-3 bg-white rounded-xl border border-gray-200">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="text-gray-800 bg-transparent outline-none w-full"
                placeholder="Ej: Pago por servicios"
              />
            </div>
          </div>
        </div>

        {/* Botón Generar QR  */}
        <div className="w-full max-w-sm pt-4">
          <Button
            onClick={userWallets.length === 0 ? () => window.location.href = '/Register-wallet' : handleGenerateQR}
            disabled={loading || (userWallets.length > 0 && (!amount || parseFloat(amount) <= 0 || !selectedWallet))}
            className="w-full text-white font-bold py-4 rounded-xl text-lg transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ 
              backgroundColor: '#32DE8A',
              backgroundImage: 'linear-gradient(135deg, #32DE8A 0%, #2BC875 100%)'
            }}
          >
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              {loading 
                ? "Cargando..." 
                : userWallets.length === 0 
                ? "Registra una Wallet" 
                : "Generar Código QR"
              }
            </div>
          </Button>
          
          {/* Información adicional */}
          <div className="text-center mt-4">
            <p className="text-xs text-gray-400">
              {loading 
                ? "Cargando tus wallets..." 
                : userWallets.length === 0
                ? "Necesitas registrar una wallet primero"
                : !selectedWallet 
                ? "Selecciona una wallet para generar el código QR" 
                : "Al generar el QR, podrás compartirlo para recibir pagos al instante"
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}