"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Copy, CheckCircle, QrCode, Wallet, ChevronDown } from "lucide-react"

export default function ReceivePage() {
  const [amount, setAmount] = useState("0.00")
  const [selectedWallet, setSelectedWallet] = useState("")
  const [description, setDescription] = useState("")
  const [copied, setCopied] = useState(false)
  const [showWalletDropdown, setShowWalletDropdown] = useState(false)

  // Datos simulados de wallets del usuario
  const userWallets = [
    { id: "1", name: "Wallet Principal", address: "0x742d35Cc6634C0532925a3b8...", type: "ETH" },
    { id: "2", name: "Wallet de Ahorros", address: "0x8a3b7Cc8922925a3b8742d...", type: "BTC" },
    { id: "3", name: "Wallet Comercial", address: "0x3b8a742d35Cc60532925a3...", type: "USDT" }
  ]

  const handleGenerateQR = () => {
    // Validar que todos los datos necesarios estén completos
    if (!amount || amount === "0.00") {
      alert("Por favor, ingresa un monto válido")
      return
    }
    
    if (!selectedWallet) {
      alert("Por favor, selecciona una wallet")
      return
    }

    // Obtener datos de la wallet seleccionada
    const walletData = userWallets.find(w => w.id === selectedWallet)
    const walletName = walletData ? walletData.name : "Wallet desconocida"
    
    // Crear URL con todos los parámetros
    const params = new URLSearchParams({
      amount: amount,
      wallet: walletName,
      description: description || `Pago a ${walletName}`,
      walletAddress: walletData?.address || "",
      walletType: walletData?.type || ""
    })
    
    console.log("📤 Navegando a QR con datos:", {
      amount,
      wallet: walletName,
      description: description || `Pago a ${walletName}`,
      walletAddress: walletData?.address,
      walletType: walletData?.type
    })
    
    window.location.href = `/receive/qr?${params.toString()}`
  }

  const handleCopyWallet = () => {
    const wallet = userWallets.find(w => w.id === selectedWallet)
    if (wallet) {
      navigator.clipboard.writeText(wallet.address)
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

  const selectedWalletData = userWallets.find(w => w.id === selectedWallet)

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
                  {userWallets.map((wallet) => (
                    <button
                      key={wallet.id}
                      onClick={() => {
                        setSelectedWallet(wallet.id)
                        setShowWalletDropdown(false)
                      }}
                      className="w-full flex items-center gap-3 p-3 hover:bg-green-50 transition-colors first:rounded-t-xl last:rounded-b-xl"
                    >
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <span className="text-xs font-bold" style={{ color: '#32DE8A' }}>
                          {wallet.type}
                        </span>
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-800">{wallet.name}</div>
                        <div className="text-xs text-gray-500 font-mono">{wallet.address}</div>
                      </div>
                    </button>
                  ))}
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
            onClick={handleGenerateQR}
            disabled={!amount || parseFloat(amount) <= 0 || !selectedWallet}
            className="w-full text-white font-bold py-4 rounded-xl text-lg transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ 
              backgroundColor: '#32DE8A',
              backgroundImage: 'linear-gradient(135deg, #32DE8A 0%, #2BC875 100%)'
            }}
          >
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              Generar Código QR
            </div>
          </Button>
          
          {/* Información adicional */}
          <div className="text-center mt-4">
            <p className="text-xs text-gray-400">
              {!selectedWallet 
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