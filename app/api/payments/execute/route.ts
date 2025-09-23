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

// Handle POST request to execute payment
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
    const { quoteId, paymentPointer, amount, description } = inputBodyObj;
    
    if (!quoteId) {
      return NextResponse.json(
        { error: "Please provide a quoteId parameter" },
        { status: 400, headers: corsHeaders }
      );
    }

    console.log("⚡ Payment execution request received:", {
      quoteId,
      paymentPointer,
      amount,
      description
    });

    // Mock payment execution - in production this would call Open Payments API
    const payment = {
      id: `payment_${Date.now()}`,
      quoteId,
      paymentPointer: paymentPointer || "https://wallet.interledger-test.dev/alice",
      amount: {
        value: amount?.toString() || "0",
        assetCode: "USD",
        assetScale: 2
      },
      description: description || "Payment executed from Imperium",
      status: "PENDING",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Simulate processing time
    setTimeout(() => {
      payment.status = "COMPLETED";
      payment.updatedAt = new Date().toISOString();
      console.log("✅ Payment completed:", payment.id);
    }, 2000);

    console.log("🔄 Payment initiated:", payment);

    return NextResponse.json(
      { 
        success: true,
        payment,
        message: "Payment execution initiated successfully"
      },
      { status: 200, headers: corsHeaders }
    );

  } catch (error) {
    console.error("❌ Error executing payment:", error);
    
    return NextResponse.json(
      { 
        error: "Internal server error while executing payment",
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
      message: "Payment Execution API endpoint",
      usage: "Send POST request with { quoteId, paymentPointer?, amount?, description? }"
    },
    { status: 200, headers: corsHeaders }
  );
}