/**
 * Página de prueba para Open Payments API
 * Permite testear la integración con Interledger
 */
'use client'

import { useState } from 'react'
import { usePayments } from '@/hooks/usePayments'

export default function TestPaymentsPage() {
  const [amount, setAmount] = useState('10.00')
  const [destinationWallet, setDestinationWallet] = useState('https://ilp.interledger-test.dev/bob')
  const [description, setDescription] = useState('Pago de prueba desde Imperium')
  
  const [quote, setQuote] = useState<any>(null)
  const [payment, setPayment] = useState<any>(null)
  
  const { 
    isLoading, 
    error, 
    createQuote, 
    executePayment, 
    processPayment,
    formatAmount,
    clearError 
  } = usePayments()

  const handleCreateQuote = async () => {
    clearError()
    setQuote(null)
    setPayment(null)

    const newQuote = await createQuote({
      amount,
      destinationWalletUrl: destinationWallet,
      description
    })

    if (newQuote) {
      setQuote(newQuote)
    }
  }

  const handleExecutePayment = async () => {
    if (!quote) {
      alert('Primero debes crear un quote')
      return
    }

    const result = await executePayment(quote.quoteId, description)
    if (result) {
      setPayment(result)
    }
  }

  const handleProcessFullPayment = async () => {
    clearError()
    setQuote(null)
    setPayment(null)

    const result = await processPayment({
      amount,
      destinationWalletUrl: destinationWallet,
      description
    })

    if (result) {
      setPayment(result)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            🧪 Prueba de Open Payments API
          </h1>

          {/* Configuración del pago */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Configuración del Pago
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monto (USD)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="10.00"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Wallet de Destino
                </label>
                <input
                  type="url"
                  value={destinationWallet}
                  onChange={(e) => setDestinationWallet(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://ilp.interledger-test.dev/bob"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Descripción del pago"
                />
              </div>

              {/* Botones de acción */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={handleCreateQuote}
                  disabled={isLoading}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? '⏳ Creando Quote...' : '💰 Crear Quote'}
                </button>

                <button
                  onClick={handleExecutePayment}
                  disabled={isLoading || !quote}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? '⏳ Ejecutando...' : '🚀 Ejecutar Pago'}
                </button>

                <button
                  onClick={handleProcessFullPayment}
                  disabled={isLoading}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? '⏳ Procesando...' : '⚡ Pago Completo (Quote + Execute)'}
                </button>
              </div>
            </div>

            {/* Resultados */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Resultados
              </h2>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <div className="flex">
                    <span className="text-red-600 mr-2">❌</span>
                    <div>
                      <h3 className="text-red-800 font-medium">Error</h3>
                      <p className="text-red-700 text-sm mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {quote && (
                <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                  <div className="flex">
                    <span className="text-blue-600 mr-2">📋</span>
                    <div className="w-full">
                      <h3 className="text-blue-800 font-medium mb-2">Quote Creado</h3>
                      <div className="text-sm text-blue-700 space-y-1">
                        <p><strong>ID:</strong> {quote.quoteId}</p>
                        <p><strong>Monto a enviar:</strong> ${formatAmount(quote.sendAmount.value, quote.sendAmount.assetScale)} {quote.sendAmount.assetCode}</p>
                        <p><strong>Monto a recibir:</strong> ${formatAmount(quote.receiveAmount.value, quote.receiveAmount.assetScale)} {quote.receiveAmount.assetCode}</p>
                        <p><strong>Expira:</strong> {new Date(quote.expiresAt).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {payment && (
                <div className="bg-green-50 border border-green-200 rounded-md p-4">
                  <div className="flex">
                    <span className="text-green-600 mr-2">✅</span>
                    <div className="w-full">
                      <h3 className="text-green-800 font-medium mb-2">Pago Ejecutado</h3>
                      <div className="text-sm text-green-700 space-y-1">
                        <p><strong>ID:</strong> {payment.id}</p>
                        <p><strong>Estado:</strong> 
                          <span className={`ml-1 px-2 py-1 rounded-full text-xs ${
                            payment.status === 'completed' ? 'bg-green-100 text-green-800' :
                            payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {payment.status}
                          </span>
                        </p>
                        <p><strong>Monto:</strong> ${payment.amount}</p>
                        <p><strong>Fecha:</strong> {new Date(payment.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {!error && !quote && !payment && !isLoading && (
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                  <div className="text-center text-gray-500">
                    <p>Los resultados aparecerán aquí</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Información de configuración */}
          <div className="mt-8 p-4 bg-gray-50 rounded-md">
            <h3 className="font-medium text-gray-800 mb-2">📝 Información de Configuración</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Tu Wallet:</strong> {process.env.NEXT_PUBLIC_WALLET_ADDRESS || 'No configurado'}</p>
              <p><strong>Servidor de Auth:</strong> {process.env.NEXT_PUBLIC_AUTH_SERVER || 'No configurado'}</p>
              <p><strong>API Key configurado:</strong> {process.env.NEXT_PUBLIC_API_KEY_STATUS || 'Verificando...'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}