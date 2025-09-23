import { NextRequest, NextResponse } from 'next/server';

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

// Handle POST request to get payment quote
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
    const { amount, currency = "USD", walletUrl } = inputBodyObj;
    
    if (!amount) {
      return NextResponse.json(
        { error: "Please provide an amount parameter" },
        { status: 400, headers: corsHeaders }
      );
    }

    console.log("📊 Quote request received:", {
      amount,
      currency,
      walletUrl
    });

    // Mock quote response - in production this would call Open Payments API
    const quote = {
      id: `quote_${Date.now()}`,
      amount: {
        value: amount.toString(),
        assetCode: currency,
        assetScale: 2
      },
      receiver: walletUrl || "https://wallet.interledger-test.dev/",
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
      estimatedExchangeRate: 1.0,
      fees: {
        value: "0",
        assetCode: currency,
        assetScale: 2
      }
    };

    console.log("✅ Quote generated:", quote);

    return NextResponse.json(
      { 
        success: true,
        quote,
        message: "Quote generated successfully"
      },
      { status: 200, headers: corsHeaders }
    );

  } catch (error) {
    console.error("❌ Error generating quote:", error);
    
    return NextResponse.json(
      { 
        error: "Internal server error while generating quote",
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500, headers: corsHeaders }
    );
  }
}

// Handle GET request (for testing)
export async function GET(request: NextRequest) {
  return NextResponse.json(
    { 
      message: "Payment Quote API endpoint",
      usage: "Send POST request with { amount, currency?, walletUrl? }"
    },
    { status: 200, headers: corsHeaders }
  );
}