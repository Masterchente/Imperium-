"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, CheckCircle } from "lucide-react"
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function PaySuccessPage() {
  const [paymentData] = useState({
    amount: "1000.00",
    recipient: "Jimena Menendes Medina", 
    folio: "ENT 333",
    wallet: "Wallet 1",
    description: "inscripción", 
    date: "23/09/2025",
  })

  const [isDownloading, setIsDownloading] = useState(false)
  const receiptRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!receiptRef.current) {
      console.error("❌ Error: Referencia del contenido no encontrada")
      alert("Error: No se pudo encontrar el contenido a exportar")
      return
    }

    try {
      setIsDownloading(true)
      console.log("📄 Iniciando generación de comprobante PDF...")
      console.log("📐 Elemento a capturar:", receiptRef.current)

      // Verificar que el elemento tenga contenido
      if (!receiptRef.current.offsetHeight || !receiptRef.current.offsetWidth) {
        throw new Error("El elemento a capturar no tiene dimensiones válidas")
      }

      console.log(`📏 Dimensiones del elemento: ${receiptRef.current.offsetWidth}x${receiptRef.current.offsetHeight}`)

      // Crear canvas del contenido con configuración mejorada
      console.log("🖼️ Creando canvas...")
      const canvas = await html2canvas(receiptRef.current, {
        background: '#ffffff',
        useCORS: true,
        allowTaint: true,
        logging: true, // Habilitar logging para debug
        width: receiptRef.current.offsetWidth,
        height: receiptRef.current.offsetHeight,
      })

      console.log(`✅ Canvas creado: ${canvas.width}x${canvas.height}`)

      if (!canvas || canvas.width === 0 || canvas.height === 0) {
        throw new Error("No se pudo generar el canvas o tiene dimensiones inválidas")
      }

      // Crear PDF
      console.log("📋 Creando documento PDF...")
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      })

      // Calcular dimensiones para centrar la imagen
      const imgWidth = 180 // Ancho en mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      const x = (210 - imgWidth) / 2 // Centrar horizontalmente en A4
      const y = 20 // Margen superior

      console.log(`📐 Dimensiones PDF: ${imgWidth}x${imgHeight}mm en posición (${x}, ${y})`)

      // Convertir canvas a imagen
      const imgData = canvas.toDataURL('image/png', 1.0)
      
      if (!imgData || imgData === 'data:,') {
        throw new Error("No se pudo convertir el canvas a imagen")
      }

      console.log("🖼️ Imagen generada, tamaño:", imgData.length, "caracteres")

      // Agregar imagen al PDF
      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight)

      // Generar nombre de archivo con fecha y folio
      const fileName = `Comprobante_${paymentData.folio.replace(/\s+/g, '_')}_${paymentData.date.replace(/\//g, '-')}.pdf`
      
      console.log(`💾 Guardando como: ${fileName}`)

      // Descargar
      pdf.save(fileName)

      console.log(`✅ PDF descargado exitosamente: ${fileName}`)
      
      // Mostrar mensaje de éxito
      setTimeout(() => {
        alert(`✅ Comprobante descargado exitosamente como: ${fileName}`)
      }, 500)

    } catch (error: any) {
      console.error("❌ Error detallado al generar PDF:")
      console.error("- Mensaje:", error.message)
      console.error("- Stack:", error.stack)
      console.error("- Error completo:", error)
      
      // Intentar generar PDF alternativo con solo texto
      try {
        console.log("🔄 Intentando generar PDF alternativo con texto...")
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        })

        // Agregar contenido como texto
        pdf.setFontSize(20)
        pdf.text('¡Pago exitoso!', 105, 30, { align: 'center' })
        
        pdf.setFontSize(14)
        pdf.text('Datos del pago:', 105, 50, { align: 'center' })
        
        pdf.setFontSize(12)
        let yPos = 80
        const lineHeight = 10

        // Agregar datos
        pdf.text(`Receptor: ${paymentData.recipient}`, 20, yPos)
        yPos += lineHeight
        pdf.text(`Folio: ${paymentData.folio}`, 20, yPos)
        yPos += lineHeight
        pdf.text(`Monto: $${paymentData.amount}`, 20, yPos)
        yPos += lineHeight
        pdf.text(`Wallet: ${paymentData.wallet}`, 20, yPos)
        yPos += lineHeight
        pdf.text(`Descripción: ${paymentData.description}`, 20, yPos)
        yPos += lineHeight
        pdf.text(`Fecha: ${paymentData.date}`, 20, yPos)

        const fileName = `Comprobante_${paymentData.folio.replace(/\s+/g, '_')}_${paymentData.date.replace(/\//g, '-')}.pdf`
        pdf.save(fileName)
        
        console.log("✅ PDF alternativo generado exitosamente")
        alert(`✅ Comprobante generado exitosamente (modo texto):\n${fileName}`)
        
      } catch (fallbackError: any) {
        console.error("❌ Error también en PDF alternativo:", fallbackError)
        alert(`❌ Error al generar el comprobante:\n${error.message}\n\nTambién falló el modo alternativo. Por favor, intenta nuevamente.`)
      }
    } finally {
      setIsDownloading(false)
    }
  }

  const handleFinish = () => {
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">
        {/* Contenido a capturar en PDF */}
        <div ref={receiptRef} className="bg-white p-6 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-lg font-bold text-black">¡Pago exitoso!</h1>
            <p className="text-gray-600 text-sm">Datos del pago:</p>
          </div>

          {/* Success Icon - Cambiado por CheckCircle */}
          <div className="flex justify-center">
            <CheckCircle className="w-16 h-16 text-[#32DE8A]" />
          </div>

        {/* Details Card */}
        <Card className="bg-gray-50 p-5 rounded-2xl space-y-4 border-0 shadow-sm">
          <div className="flex justify-between items-start">
            <p className="text-gray-600 text-sm">Receptor</p>
            <p className="text-[#32DE8A] font-medium text-sm text-right max-w-[60%]">{paymentData.recipient}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Folio</p>
            <p className="text-[#32DE8A] font-medium text-sm">{paymentData.folio}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Monto</p>
            <p className="text-[#32DE8A] font-medium text-sm">${paymentData.amount}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Wallet</p>
            <p className="text-[#32DE8A] font-medium text-sm">{paymentData.wallet}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Descripción</p>
            <p className="text-[#32DE8A] font-medium text-sm">{paymentData.description}</p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-sm">Fecha:</p>
            <p className="text-[#32DE8A] font-medium text-sm">{paymentData.date}</p>
          </div>
        </Card>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full bg-[#32DE8A] hover:bg-[#2bc574] text-white font-medium py-3 rounded-xl flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? "Generando PDF..." : "Descargar"}</span>
          </Button>

          <Button
            onClick={handleFinish}
            className="w-full bg-[#32DE8A] hover:bg-[#2bc574] text-white font-medium py-3 rounded-xl"
          >
            Concluir
          </Button>
        </div>
      </div>
    </div>
  )
}