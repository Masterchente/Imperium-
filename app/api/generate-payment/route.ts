import { NextRequest, NextResponse } from 'next/server';
import { createAuthenticatedClient } from '@interledger/open-payments';

// CORS headers for API routes
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Handle OPTIONS request for CORS preflight
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 200, headers: corsHeaders });
}

// Handle POST request to generate payment
export async function POST(request: NextRequest) {
  try {
    // Extract body object
    const inputBodyObj = await request.json();
    
    if (!inputBodyObj) {
      return NextResponse.json(
        { error: "Please include a non-empty object in the post request" },
        { status: 400, headers: corsHeaders }
      );
    }

    // Validate required parameters
    const { amount, description, walletUrl, apiKey } = inputBodyObj;
    
    if (!amount) {
      return NextResponse.json(
        { error: "Please provide an amount parameter" },
        { status: 400, headers: corsHeaders }
      );
    }

    if (!walletUrl) {
      return NextResponse.json(
        { error: "Please provide a walletUrl parameter" },
        { status: 400, headers: corsHeaders }
      );
    }

    console.log("📥 Payment request received:", {
      amount,
      description,
      walletUrl,
      hasApiKey: !!apiKey
    });

    // Call the incoming payment API to create a proper payment request
    try {
      const incomingPaymentResponse = await fetch(`${request.url.split('/api')[0]}/api/incoming-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount,
          walletAddress: walletUrl,
          description: description || "Payment generated from Imperium",
          privateKey: process.env.WALLET_PRIVATE_KEY,
          keyId: process.env.WALLET_KEY_ID
        })
      });

      if (!incomingPaymentResponse.ok) {
        throw new Error('Failed to create incoming payment');
      }

      const incomingPaymentData = await incomingPaymentResponse.json();
      const paymentUrl = incomingPaymentData.incomingPayment.id;

      console.log("✅ Incoming payment created:", paymentUrl);

      return NextResponse.json(
        { 
          success: true,
          paymentUrl,
          incomingPayment: incomingPaymentData.incomingPayment,
          message: "Payment URL generated successfully"
        },
        { status: 200, headers: corsHeaders }
      );

    } catch (incomingPaymentError) {
      console.error("❌ Error creating incoming payment, using fallback:", incomingPaymentError);
      
      // Fallback to mock payment URL
      const paymentData = {
        amount,
        description: description || "Payment generated from Imperium",
        walletUrl,
        timestamp: Date.now()
      };

      const paymentUrlData = btoa(JSON.stringify(paymentData));
      const paymentUrl = `imperium://pay/${paymentUrlData}`;

      console.log("✅ Fallback payment generated:", paymentUrl);

      return NextResponse.json(
        { 
          success: true,
          paymentUrl,
          message: "Fallback payment URL generated successfully",
          fallback: true
        },
        { status: 200, headers: corsHeaders }
      );
    }

  } catch (error) {
    console.error("❌ Error generating payment:", error);
    
    return NextResponse.json(
      { 
        error: "Internal server error while generating payment",
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500, headers: corsHeaders }
    );
  }
}

// Handle GET request (optional, for testing)
export async function GET(request: NextRequest) {
  return NextResponse.json(
    { 
      message: "Generate Payment API endpoint",
      usage: "Send POST request with { amount, description, walletUrl, apiKey }"
    },
    { status: 200, headers: corsHeaders }
  );
}