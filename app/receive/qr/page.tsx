"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Share2, Download } from "lucide-react"
import { useSearchParams } from "next/navigation"
import QRCode from 'qrcode'

export default function ReceiveQRPage() {
  const searchParams = useSearchParams()
  const amount = searchParams.get("amount") || "0.00"
  const wallet = searchParams.get("wallet") || "Wallet no especificada"
  const description = searchParams.get("description") || "Pago IMPERIUM"
  const walletAddress = searchParams.get("walletAddress") || ""
  const walletType = searchParams.get("walletType") || ""
  
  console.log("📥 Parámetros recibidos en QR:", {
    amount,
    wallet,
    description,
    walletAddress,
    walletType
  })
  
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutos
  const [qrDataUrl, setQrDataUrl] = useState<string>("")
  const [isGeneratingQR, setIsGeneratingQR] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Generar QR cuando carga el componente
  useEffect(() => {
    generateQRCode()
  }, [amount, wallet, description])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const generateQRCode = async () => {
    try {
      setIsGeneratingQR(true)
      
      // Validar que los datos básicos estén disponibles
      if (!amount || amount === "0.00") {
        throw new Error("Monto no válido")
      }
      
      if (!wallet) {
        throw new Error("Wallet no especificada")
      }
      
      // Crear el objeto JSON con los datos del pago (estructura simplificada)
      const paymentData = {
        // Datos principales
        type: "IMPERIUM_PAYMENT_REQUEST",
        version: "1.0",
        
        // Datos del pago
        amount: parseFloat(amount),
        currency: walletType || "USD",
        description: description || "Pago IMPERIUM",
        
        // Datos de la wallet
        wallet_name: wallet,
        wallet_address: walletAddress || "",
        wallet_type: walletType || "",
        
        // Metadatos
        payment_id: `PAY_${Date.now()}`,
        recipient: "Usuario IMPERIUM",
        created_at: new Date().toISOString(),
        expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString()
      }

      // Crear JSON compacto (sin espacios)
      const jsonString = JSON.stringify(paymentData)
      
      // Logging detallado
      console.log("📦 Datos originales para QR:")
      console.table({
        amount: amount,
        wallet: wallet,
        description: description,
        walletAddress: walletAddress,
        walletType: walletType
      })
      
      console.log("📋 Objeto JSON completo:", paymentData)
      console.log("🔗 JSON string (longitud: " + jsonString.length + "):", jsonString)
      
      // Verificar que el JSON sea válido
      try {
        const testParse = JSON.parse(jsonString)
        console.log("✅ JSON válido - test de parsing exitoso")
      } catch (parseError) {
        throw new Error("JSON generado no es válido: " + parseError)
      }

      // Generar QR con configuración optimizada
      const qrOptions = {
        errorCorrectionLevel: 'H' as const, // Nivel más alto para mejor lectura
        type: 'image/png' as const,
        quality: 1.0, // Máxima calidad
        margin: 2, // Margen más amplio
        color: {
          dark: '#2EE59D', // Color verde
          light: '#FFFFFF' // Fondo blanco
        },
        width: 300 // Tamaño más grande para mejor legibilidad
      }

      // Generar el QR
      console.log("🔄 Generando QR con datos...")
      const qrDataURL = await QRCode.toDataURL(jsonString, qrOptions)
      setQrDataUrl(qrDataURL)
      
      console.log("✅ QR generado exitosamente")
      console.log("📊 Tamaño del QR generado:", qrDataURL.length, "caracteres")
      
      // Verificación adicional - intentar leer el QR inmediatamente
      console.log("🔍 Contenido esperado en el QR:", jsonString)
      
    } catch (error) {
      console.error("❌ Error al generar QR:", error)
      const errorMessage = error instanceof Error ? error.message : "Error desconocido"
      alert("Error al generar el código QR: " + errorMessage)
    } finally {
      setIsGeneratingQR(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    return `${mins} minutos`
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/receive/qr?amount=${amount}&wallet=${encodeURIComponent(wallet)}&description=${encodeURIComponent(description)}`
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Código QR de Pago - IMPERIUM",
          text: `Solicitud de pago por $${amount} - ${description}`,
          url: shareUrl,
        })
        console.log("✅ Compartido exitosamente")
      } catch (error) {
        console.log("Usuario canceló compartir")
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl)
        alert("✅ Enlace copiado al portapapeles")
        console.log("📋 URL copiada:", shareUrl)
      } catch (error) {
        console.error("❌ Error al copiar:", error)
        alert("No se pudo copiar el enlace")
      }
    }
  }

  const handleDownload = async () => {
    if (!qrDataUrl) {
      alert("QR no disponible para descargar")
      return
    }

    try {
      // Crear canvas para combinar QR + logo
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      canvas.width = 300
      canvas.height = 300

      // Crear imagen del QR
      const qrImg = new Image()
      qrImg.onload = async () => {
        // Dibujar QR
        ctx?.drawImage(qrImg, 0, 0, 300, 300)

        // Intentar agregar logo en el centro
        try {
          const logoImg = new Image()
          logoImg.onload = () => {
            const logoSize = 60
            const x = (300 - logoSize) / 2
            const y = (300 - logoSize) / 2
            
            // Fondo blanco para el logo
            ctx!.fillStyle = 'white'
            ctx!.fillRect(x - 5, y - 5, logoSize + 10, logoSize + 10)
            
            // Dibujar logo
            ctx?.drawImage(logoImg, x, y, logoSize, logoSize)
            
            // Descargar
            downloadCanvas(canvas)
          }
          logoImg.onerror = () => {
            console.log("🔸 Logo no encontrado, descargando QR sin logo")
            downloadCanvas(canvas)
          }
          logoImg.src = '/logo_sin_letra.png'
        } catch (error) {
          console.log("🔸 Error con logo, descargando QR básico")
          downloadCanvas(canvas)
        }
      }
      qrImg.src = qrDataUrl

    } catch (error) {
      console.error("❌ Error al descargar:", error)
      alert("Error al descargar el QR")
    }
  }

  const downloadCanvas = (canvas: HTMLCanvasElement) => {
    const timestamp = new Date().toISOString().split('T')[0]
    const filename = `QR_Imperium_${amount}_${wallet}_${timestamp}.png`
    
    const link = document.createElement('a')
    link.download = filename
    link.href = canvas.toDataURL('image/png', 1.0) // Máxima calidad
    link.click()
    
    console.log("✅ QR descargado exitosamente como:", filename)
    
    // También descargar los datos como archivo de texto para debugging
    downloadQRData(timestamp)
  }

  const downloadQRData = (timestamp: string) => {
    try {
      const paymentData = {
        type: "IMPERIUM_PAYMENT_REQUEST",
        version: "1.0",
        amount: parseFloat(amount),
        currency: walletType || "USD",
        description: description || "Pago IMPERIUM",
        wallet_name: wallet,
        wallet_address: walletAddress || "",
        wallet_type: walletType || "",
        payment_id: `PAY_${Date.now()}`,
        recipient: "Usuario IMPERIUM",
        created_at: new Date().toISOString(),
        expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString()
      }
      
      const jsonString = JSON.stringify(paymentData, null, 2)
      const blob = new Blob([jsonString], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.download = `QR_Data_Imperium_${amount}_${wallet}_${timestamp}.json`
      link.href = url
      link.click()
      
      URL.revokeObjectURL(url)
      console.log("📄 Datos JSON descargados para debugging")
    } catch (error) {
      console.log("⚠️ No se pudo descargar los datos JSON:", error)
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F7] flex flex-col items-center px-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-6">
        <button onClick={() => (window.location.href = "/receive")}>
          <ArrowLeft className="w-6 h-6 text-green-600" />
        </button>
        <h1 className="text-lg font-bold text-[#0D3A3C]">Recibir</h1>
        <div className="w-6" />
      </div>

      {/* Títulos */}
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold text-black">¡ Generado con éxito !</h1>
        <p className="text-gray-700 text-base mt-1">Código QR</p>
        <p className="text-sm text-gray-400 mt-1">Expira en {formatTime(timeLeft)}</p>
      </div>

      {/* QR code real */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-6">
        <div className="relative w-64 h-64 flex items-center justify-center">
          {isGeneratingQR ? (
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mx-auto mb-2"></div>
              <p className="text-gray-500 text-sm">Generando QR...</p>
            </div>
          ) : qrDataUrl ? (
            <div className="relative w-full h-full">
              <img
                src={qrDataUrl}
                alt="Código QR de Pago"
                className="w-full h-full object-contain"
              />
              {/* Logo en el centro */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white rounded-lg p-1 shadow-sm">
                  <img 
                    src="/logo_sin_letra.png" 
                    alt="Logo Imperium" 
                    className="w-12 h-12"
                    onError={(e) => {
                      // Ocultar si no se puede cargar el logo
                      (e.target as HTMLElement).style.display = 'none'
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500">
              <p>Error al generar QR</p>
              <button 
                onClick={generateQRCode}
                className="text-green-600 underline text-sm mt-2"
              >
                Reintentar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Información del pago */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 w-full max-w-sm">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Monto:</span>
            <span className="font-medium text-green-600">${amount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Wallet:</span>
            <span className="font-medium">{wallet}</span>
          </div>
          {walletType && (
            <div className="flex justify-between">
              <span className="text-gray-600">Tipo:</span>
              <span className="font-medium text-blue-600">{walletType}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">Descripción:</span>
            <span className="font-medium">{description}</span>
          </div>
          {walletAddress && (
            <div className="pt-2 border-t border-gray-100">
              <span className="text-gray-600 text-xs">Dirección:</span>
              <p className="font-mono text-xs text-gray-800 mt-1 break-all">
                {walletAddress}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Botones */}
      <div className="w-full max-w-sm space-y-3">
        <Button
          onClick={handleShare}
          className="w-full bg-[#2EE59D] hover:bg-[#24cd8c] text-white font-semibold py-3 rounded-full shadow-md"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Compartir
        </Button>

        <Button
          onClick={handleDownload}
          className="w-full bg-[#2EE59D] hover:bg-[#24cd8c] text-white font-semibold py-3 rounded-full shadow-md"
        >
          <Download className="w-4 h-4 mr-2" />
          Descargar
        </Button>
      </div>
    </div>
  )
}
