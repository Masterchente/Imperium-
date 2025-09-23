"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Upload, Camera } from "lucide-react"
// Import dinámico de Html5Qrcode para evitar problemas de SSR

export default function PayPage() {
  const [scannedResult, setScannedResult] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [videoStatus, setVideoStatus] = useState(0) // Para forzar re-renders
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  // Función para iniciar la cámara
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 640 },
          height: { ideal: 640 }
        }
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        
        videoRef.current.onloadedmetadata = () => {
          setIsCameraActive(true)
          setErrorMessage("")
        }
        
        videoRef.current.oncanplay = () => {
          setIsCameraActive(true)
          setErrorMessage("")
        }
        
        setTimeout(() => {
          if (videoRef.current && videoRef.current.readyState >= 2) {
            setIsCameraActive(true)
            setErrorMessage("")
          }
        }, 1000)
        
        try {
          await videoRef.current.play()
        } catch (playError) {
          // Error silencioso - puede ser normal
        }
      }
    } catch (error) {
      setErrorMessage("No se pudo acceder a la cámara. Por favor, permite el acceso o usa la opción de subir archivo.")
      setIsCameraActive(false)
    }
  }

  // Función para procesar resultado QR
  const processQRResult = (qrCodeText: string, source: string) => {
    setIsProcessing(false)
    
    try {
      // Intentar parsear como JSON si es posible
      let resultData
      try {
        resultData = JSON.parse(qrCodeText)
        console.log(`✅ QR JSON detectado desde ${source}:`, resultData)
      } catch {
        // Si no es JSON, usar como texto plano
        resultData = qrCodeText
        console.log(`✅ QR texto detectado desde ${source}:`, qrCodeText)
      }
      
      setScannedResult(qrCodeText)
      
      // Detener cámara si está activa
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
      
      // Guardar resultado en localStorage para la siguiente página
      localStorage.setItem('scannedQRData', qrCodeText)
      
      window.location.href = "/pay/confirm"
      
    } catch (error) {
      setErrorMessage(`Error al procesar el código QR desde ${source}. Por favor, intenta nuevamente.`)
    }
  }

  // Función para procesar archivos de imagen con Html5QrcodeScanner
  const processImageFile = async (file: File, source: string) => {
    try {
      // Import dinámico para evitar problemas de SSR
      const { Html5Qrcode } = await import('html5-qrcode')
      
      // Crear una instancia temporal
      const html5QrCode = new Html5Qrcode("temp-qr-reader")
      
      try {
        const qrCodeText = await html5QrCode.scanFile(file, true)
        
        // Limpiar la instancia
        await html5QrCode.clear()
        
        processQRResult(qrCodeText, source)
        
      } catch (scanError) {
        // Intentar limpiar incluso si falló
        try {
          await html5QrCode.clear()
        } catch (clearError) {
          // Ignorar errores de limpieza
        }
        throw scanError
      }
      
    } catch (error) {
      setIsProcessing(false)
      console.log(`Error escaneando ${source}:`, error)
      setErrorMessage(`No se pudo detectar un código QR en ${source}. Asegúrate de que la imagen contenga un código QR válido y bien visible.`)
    }
  }

  // Función para capturar y procesar QR de la cámara
  const captureFromCamera = async () => {
    if (!videoRef.current || !canvasRef.current) {
      setErrorMessage("Cámara no disponible")
      return
    }

    setIsProcessing(true)
    setErrorMessage("")
    
    try {
      const canvas = canvasRef.current
      const video = videoRef.current
      const ctx = canvas.getContext('2d')
      
      if (!ctx) {
        throw new Error("No se pudo obtener contexto del canvas")
      }
      
      // Configurar canvas con las dimensiones del video
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      
      // Dibujar frame actual (sin voltear para mejor detección)
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      
      // Convertir canvas a blob y luego usar Html5QrcodeScanner
      canvas.toBlob(async (blob) => {
        if (blob) {
          const file = new File([blob], "camera-capture.jpg", { type: "image/jpeg" })
          await processImageFile(file, "cámara")
        } else {
          setIsProcessing(false)
          setErrorMessage("No se pudo capturar la imagen")
        }
      }, "image/jpeg", 0.95)
      
    } catch (error) {
      setIsProcessing(false)
      setErrorMessage("Error al capturar desde la cámara")
    }
  }

  // Función para manejar archivos subidos
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setIsProcessing(true)
      setErrorMessage("")
      
      // Verificar que es un archivo de imagen
      if (!file.type.startsWith('image/')) {
        setIsProcessing(false)
        setErrorMessage("Por favor selecciona un archivo de imagen válido.")
        return
      }
      
      try {
        await processImageFile(file, "archivo")
      } catch (error) {
        setIsProcessing(false)
        setErrorMessage("Error al procesar el archivo. Por favor, intenta nuevamente.")
      }
    }
  }

  // Iniciar cámara automáticamente al cargar componente
  useEffect(() => {
    startCamera()
    
    const statusInterval = setInterval(() => {
      if (videoRef.current) {
        setVideoStatus(videoRef.current.readyState)
        
        if (videoRef.current.readyState >= 2 && !isCameraActive && streamRef.current) {
          setIsCameraActive(true)
        }
      }
    }, 500)
    
    return () => {
      clearInterval(statusInterval)
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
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
          {/* Video siempre presente pero solo visible cuando está activo */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`absolute inset-0 w-full h-full object-cover rounded-xl transition-opacity duration-300 ${
              isCameraActive ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: 'scaleX(-1)', // Efecto espejo para mejor UX
            }}
            onLoadedData={() => {
              setIsCameraActive(true)
            }}
          />
          
          {/* Placeholder cuando la cámara no está activa */}
          {!isCameraActive && (
            <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-green-50">
              <div className="text-center text-gray-500">
                <Camera className="w-12 h-12 mx-auto mb-2" />
                <p className="text-sm">
                  {streamRef.current ? "Cargando vista..." : "Activando cámara..."}
                </p>
                {errorMessage && (
                  <p className="text-xs text-red-500 mt-1">
                    Error de cámara
                  </p>
                )}
              </div>
            </div>
          )}
          
          {/* Overlay para indicar área de escaneo */}
          {isCameraActive && (
            <div className="absolute inset-0 pointer-events-none">
              {/* Marco de escaneo */}
              <div className="absolute inset-8 border-2 border-white border-dashed rounded-lg opacity-60"></div>
              {/* Esquinas del marco */}
              <div className="absolute top-6 left-6 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-lg"></div>
              <div className="absolute top-6 right-6 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-lg"></div>
              <div className="absolute bottom-6 left-6 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-lg"></div>
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-lg"></div>
            </div>
          )}
          
          {/* Indicador de estado de cámara */}
          <div className="absolute top-2 right-2 z-10">
            <div className={`w-3 h-3 rounded-full ${
              isCameraActive ? 'bg-green-500' : 'bg-red-500'
            }`}></div>
          </div>
        </div>

        {/* Canvas oculto para capturar frames */}
        <canvas ref={canvasRef} className="hidden" />
        
        {/* Elemento temporal para Html5QrcodeScanner */}
        <div id="temp-qr-reader" className="hidden"></div>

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

          {/* Botón para reiniciar cámara si hay problemas */}
          {!isCameraActive && (
            <Button
              variant="outline"
              className="border-2 border-blue-400 text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-full text-sm flex items-center justify-center space-x-2"
              onClick={startCamera}
              disabled={isProcessing}
            >
              <Camera className="w-4 h-4" />
              <span>Reiniciar Cámara</span>
            </Button>
          )}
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
