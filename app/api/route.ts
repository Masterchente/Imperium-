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

// Example of GET request without parameters
// call like: GET /api
export async function GET(request: NextRequest) {
  return NextResponse.json(
    { 
      message: "Welcome to Imperium API!",
      version: "1.0.0",
      endpoints: {
        "GET /api": "This endpoint - API information",
        "GET /api/test": "Test endpoint",
        "POST /api/test": "Test endpoint with body",
        "GET /api/example?name=pedro": "Example with query parameters",
        "POST /api/generate-payment": "Generate payment URL (creates incoming payment)",
        "POST /api/incoming-payment": "Create incoming payment directly",
        "POST /api/outgoing-payment": "Create outgoing payment (requires user interaction)",
        "POST /api/continue-grant": "Continue grant after user interaction",
        "POST /api/payments/quote": "Get payment quote",
        "POST /api/payments/execute": "Execute payment"
      },
      openPayments: {
        flow: "1. Create incoming payment → 2. Create outgoing payment → 3. User approves grant → 4. Continue grant to finalize",
        documentation: "Following Open Payments standard for Interledger payments"
      }
    },
    { status: 200, headers: corsHeaders }
  );
}