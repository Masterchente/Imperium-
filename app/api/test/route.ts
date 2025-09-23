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
// call like: GET /api/test
export async function GET(request: NextRequest) {
  return NextResponse.json(
    { message: "Hello World from Imperium API!" },
    { status: 200, headers: corsHeaders }
  );
}

// Example of POST request
// call like: POST /api/test
// a body object must be included and a "content-type" header with value "application/json" included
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

    return NextResponse.json(
      { 
        message: "Hello, this is your object:", 
        data: inputBodyObj 
      },
      { status: 200, headers: corsHeaders }
    );

  } catch (error) {
    console.error("❌ Error in test endpoint:", error);
    
    return NextResponse.json(
      { 
        error: "Invalid JSON in request body",
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 400, headers: corsHeaders }
    );
  }
}