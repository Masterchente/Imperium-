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

// Example of GET request with parameters
// call like: GET /api/example?name=pedro
export async function GET(request: NextRequest) {
  // Extract and validate query parameter using URLSearchParams
  const { searchParams } = new URL(request.url);
  const inputParam = searchParams.get("name");
  
  if (!inputParam) {
    return NextResponse.json(
      { error: "Please pass a name parameter" },
      { status: 400, headers: corsHeaders }
    );
  }

  return NextResponse.json(
    { message: `Hello ${inputParam}!` },
    { status: 200, headers: corsHeaders }
  );
}