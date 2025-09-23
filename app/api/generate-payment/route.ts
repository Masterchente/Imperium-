import { NextRequest, NextResponse } from 'next/server'
import {
  createAuthenticatedClient,
  OpenPaymentsClientError,
} from "@interledger/open-payments"

export async function POST(request: NextRequest) {
  try {
    const { amount, description, walletAddress } = await request.json()

    console.log('📥 Creating incoming payment:', {
      amount,
      walletAddress,
      description,
      hasPrivateKey: !!process.env.WALLET_PRIVATE_KEY,
      hasKeyId: !!process.env.WALLET_KEY_ID
    })

    // Si no tenemos credenciales reales, usar mock
    if (!process.env.WALLET_PRIVATE_KEY || !process.env.WALLET_KEY_ID) {
      console.log('⚠️ No credentials found, using mock response')
      
      const mockPaymentUrl = `https://wallet.interledger-test.dev/incoming-payments/${Date.now()}`
      
      const qrData = {
        walletURL: mockPaymentUrl,
        amount: amount,
        description: description || 'Payment request',
        receivingAccount: walletAddress,
        assetCode: 'USD',
        assetScale: 2
      }

      console.log('✅ Mock incoming payment created:', mockPaymentUrl)

      return NextResponse.json({
        success: true,
        incomingPayment: {
          id: mockPaymentUrl,
          walletAddress: walletAddress,
          incomingAmount: {
            assetCode: 'USD',
            assetScale: 2,
            value: (parseFloat(amount) * 100).toString()
          }
        },
        qrData,
        paymentUrl: mockPaymentUrl
      })
    }

    // Configurar el cliente autenticado con credenciales reales
    const client = await createAuthenticatedClient({
      walletAddressUrl: walletAddress, // La wallet address del usuario que recibe
      privateKey: process.env.WALLET_PRIVATE_KEY,
      keyId: process.env.WALLET_KEY_ID,
    })

    // Obtener la wallet address de recepción
    const receivingWalletAddress = await client.walletAddress.get({
      url: walletAddress,
    })

    console.log('🏦 Got receiving wallet address:', receivingWalletAddress)

    // Step 1: Obtener grant para incoming payment
    const incomingPaymentGrant = await client.grant.request(
      {
        url: receivingWalletAddress.authServer,
      },
      {
        access_token: {
          access: [
            {
              type: "incoming-payment",
              actions: ["read", "complete", "create"],
            },
          ],
        },
      }
    )

    console.log('✅ Got incoming payment grant:', incomingPaymentGrant)

    // Step 2: Crear el incoming payment
    if (!('access_token' in incomingPaymentGrant)) {
      throw new Error('Invalid grant: no access token received')
    }

    const incomingPayment = await client.incomingPayment.create(
      {
        url: receivingWalletAddress.resourceServer,
        accessToken: incomingPaymentGrant.access_token.value,
      },
      {
        walletAddress: receivingWalletAddress.id,
        incomingAmount: {
          assetCode: receivingWalletAddress.assetCode,
          assetScale: receivingWalletAddress.assetScale,
          value: (parseFloat(amount) * Math.pow(10, receivingWalletAddress.assetScale)).toString(),
        },
        metadata: {
          description: description || 'Payment request',
        }
      }
    )

    console.log('✅ Created incoming payment:', incomingPayment)

    // Preparar datos para el QR
    const qrData = {
      walletURL: incomingPayment.id, // URL del incoming payment
      amount: amount,
      description: description || 'Payment request',
      receivingAccount: walletAddress, // Cuenta que recibe el pago
      assetCode: receivingWalletAddress.assetCode,
      assetScale: receivingWalletAddress.assetScale
    }

    console.log('📱 QR Data prepared:', qrData)

    return NextResponse.json({
      success: true,
      incomingPayment,
      qrData,
      paymentUrl: incomingPayment.id
    })

  } catch (error) {
    console.error('❌ Error creating incoming payment:', error)
    
    if (error instanceof OpenPaymentsClientError) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Open Payments API Error',
          details: error.message,
          description: error.description 
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal Server Error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}