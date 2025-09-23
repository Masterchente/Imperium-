"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Upload, Camera } from "lucide-react"
// @ts-ignore
import QrCode from "qrcode-reader"

export default function PayPage() {
  const [scannedResult, setScannedResult] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [isCameraActive, setIsCameraActive] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  // Función para iniciar la cámara
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } // Cámara trasera preferida
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setIsCameraActive(true)
        setErrorMessage("")
        console.log("📷 Cámara activada correctamente")
      }
    } catch (error) {
      console.error("❌ Error al acceder a la cámara:", error)
      setErrorMessage("No se pudo acceder a la cámara. Por favor, permite el acceso o usa la opción de subir archivo.")
    }
  }

  // Función para procesar QR (tanto de cámara como de archivo)
  const processQRFromImageData = (imageData: ImageData, source: string) => {
    const qr = new QrCode()
    qr.callback = (err: any, value: any) => {
      setIsProcessing(false)
      
      if (err) {
        console.error(`❌ Error al procesar QR desde ${source}:`, err.message)
        setErrorMessage(`No se pudo detectar un código QR en ${source}. Por favor, intenta nuevamente.`)
        return
      }
      
      if (value && value.result) {
        console.log(`✅ QR detectado desde ${source}:`, value.result)
        setScannedResult(value.result)
        // Detener cámara si está activa
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop())
        }
        window.location.href = "/pay/confirm"
      } else {
        console.log(`❌ No se encontró código QR en ${source}`)
        setErrorMessage(`No se encontró un código QR en ${source}. Por favor, intenta nuevamente.`)
      }
    }
    
    qr.decode(imageData)
  }

  // Función para capturar foto de la cámara
  const captureFromCamera = () => {
    if (!videoRef.current || !canvasRef.current) {
      setErrorMessage("Cámara no disponible")
      return
    }

    setIsProcessing(true)
    setErrorMessage("")
    
    const canvas = canvasRef.current
    const video = videoRef.current
    const ctx = canvas.getContext('2d')
    
    // Configurar canvas con las dimensiones del video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    // Dibujar frame actual del video en el canvas
    ctx?.drawImage(video, 0, 0)
    
    // Obtener datos de la imagen
    const imageData = ctx?.getImageData(0, 0, canvas.width, canvas.height)
    
    if (imageData) {
      console.log("📷 Captura tomada de la cámara")
      processQRFromImageData(imageData, "cámara")
    }
  }

  // Función para manejar archivos subidos
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setIsProcessing(true)
      setErrorMessage("")
      console.log("📁 Archivo seleccionado:", file.name)

      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        
        const img = new Image()
        img.onload = () => {
          const canvas = document.createElement('canvas')
          const ctx = canvas.getContext('2d')
          
          canvas.width = img.width
          canvas.height = img.height
          ctx?.drawImage(img, 0, 0)
          
          const imageData = ctx?.getImageData(0, 0, canvas.width, canvas.height)
          
          if (imageData) {
            processQRFromImageData(imageData, "archivo")
          }
        }
        
        img.onerror = () => {
          setIsProcessing(false)
          console.error("❌ Error al cargar la imagen")
          setErrorMessage("Error al cargar la imagen. Por favor, selecciona un archivo de imagen válido.")
        }
        
        img.src = result
      }
      
      reader.onerror = () => {
        setIsProcessing(false)
        console.error("❌ Error al leer el archivo")
        setErrorMessage("Error al leer el archivo. Por favor, intenta nuevamente.")
      }
      
      reader.readAsDataURL(file)
    }
  }

  // Iniciar cámara automáticamente al cargar componente
  useEffect(() => {
    startCamera()
    
    // Limpiar stream al desmontar componente
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        console.log("📷 Cámara desactivada")
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#FFF9F7] px-6">
      {/* Header */}
      <div className="flex items-center justify-between py-6">
        <button onClick={() => (window.location.href = "/dashboard")}>
          <ArrowLeft className="w-6 h-6 text-green-600" />
        </button>
        <h1 className="text-xl font-bold text-[#0D3A3C]">Pagar</h1>
        <div className="w-6" />
      </div>

      {/* Contenido */}
      <div className="flex flex-col items-center justify-center space-y-6 mt-2">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-[#0D3A3C]">Escanear código QR</h2>
          <p className="text-sm text-gray-400">Introduzca el Código para pagar</p>
        </div>

        {/* Mensaje de error */}
        {errorMessage && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-sm text-center">
            <p className="text-sm">{errorMessage}</p>
          </div>
        )}

        {/* Mensaje de procesamiento */}
        {isProcessing && (
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg max-w-sm text-center">
            <p className="text-sm">🔄 Procesando imagen...</p>
          </div>
        )}

        {/* Área de cámara */}
        <div className="w-80 h-80 bg-green-100 border-4 border-green-400 rounded-2xl overflow-hidden relative">
          {isCameraActive ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Camera className="w-12 h-12 mx-auto mb-2" />
                <p>Activando cámara...</p>
              </div>
            </div>
          )}
        </div>

        {/* Canvas oculto para capturar frames */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Botones */}
        <div className="flex flex-col space-y-4 w-full max-w-sm">
          <Button
            className="bg-[#2EE59D] hover:bg-[#24cd8c] text-white font-medium py-3 px-6 rounded-full shadow-md flex items-center justify-center space-x-2"
            onClick={captureFromCamera}
            disabled={isProcessing || !isCameraActive}
          >
            <Camera className="w-5 h-5" />
            <span>{isProcessing ? "Procesando..." : "Leer código QR"}</span>
          </Button>
          
          <Button
            variant="outline"
            className="border-2 border-green-400 text-green-600 hover:bg-green-50 font-medium py-3 px-6 rounded-full shadow-md flex items-center justify-center space-x-2"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
          >
            <Upload className="w-5 h-5" />
            <span>{isProcessing ? "Procesando..." : "Subir desde Galería"}</span>
          </Button>
        </div>

        {/* Input oculto para archivos */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
    </div>
  )
}
