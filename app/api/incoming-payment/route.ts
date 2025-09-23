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

// Handle POST request to create incoming payment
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
    const { amount, walletAddress, privateKey, keyId, description } = inputBodyObj;
    
    if (!amount) {
      return NextResponse.json(
        { error: "Please provide an amount parameter" },
        { status: 400, headers: corsHeaders }
      );
    }

    if (!walletAddress) {
      return NextResponse.json(
        { error: "Please provide a walletAddress parameter" },
        { status: 400, headers: corsHeaders }
      );
    }

    console.log("📥 Creating incoming payment:", {
      amount,
      walletAddress,
      description,
      hasPrivateKey: !!privateKey,
      hasKeyId: !!keyId
    });

    // If we don't have real credentials, create a mock incoming payment
    if (!privateKey || !keyId) {
      const mockIncomingPayment = {
        id: `https://wallet.interledger-test.dev/incoming-payments/${Date.now()}`,
        walletAddress: walletAddress,
        incomingAmount: {
          assetCode: "USD",
          assetScale: 2,
          value: (parseFloat(amount) * 100).toString() // Convert to cents
        },
        description: description || "Payment request from Imperium",
        expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      console.log("✅ Mock incoming payment created:", mockIncomingPayment.id);

      return NextResponse.json(
        { 
          success: true,
          incomingPayment: mockIncomingPayment,
          message: "Mock incoming payment created successfully"
        },
        { status: 200, headers: corsHeaders }
      );
    }

    // Real implementation with Open Payments
    try {
      // Step 1: Create authenticated client
      const client = await createAuthenticatedClient({
        walletAddressUrl: walletAddress.startsWith('$') ? 
          walletAddress.replace('$', 'https://') : walletAddress,
        privateKey: privateKey,
        keyId: keyId,
      });

      // Step 2: Get the receiving wallet address
      const receivingWalletAddress = await client.walletAddress.get({
        url: walletAddress.startsWith('$') ? 
          walletAddress.replace('$', 'https://') : walletAddress,
      });

      console.log("✅ Got receiving wallet address:", receivingWalletAddress.id);

      // Step 3: Get a grant for the incoming payment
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
      );

      console.log("✅ Got incoming payment grant");

      // Step 4: Create the incoming payment
      // Check if grant has access_token (it should for incoming payments)
      if (!('access_token' in incomingPaymentGrant)) {
        throw new Error('Invalid grant: missing access_token');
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
            description: description || "Payment request from Imperium"
          }
        }
      );

      console.log("✅ Created incoming payment:", incomingPayment.id);

      return NextResponse.json(
        { 
          success: true,
          incomingPayment,
          walletAddress: receivingWalletAddress,
          grant: incomingPaymentGrant,
          message: "Incoming payment created successfully"
        },
        { status: 200, headers: corsHeaders }
      );

    } catch (openPaymentsError) {
      console.error("❌ Open Payments error:", openPaymentsError);
      
      // Fallback to mock if real API fails
      const mockIncomingPayment = {
        id: `https://wallet.interledger-test.dev/incoming-payments/${Date.now()}`,
        walletAddress: walletAddress,
        incomingAmount: {
          assetCode: "USD",
          assetScale: 2,
          value: (parseFloat(amount) * 100).toString()
        },
        description: description || "Payment request from Imperium",
        expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      return NextResponse.json(
        { 
          success: true,
          incomingPayment: mockIncomingPayment,
          message: "Fallback: Mock incoming payment created",
          error: openPaymentsError instanceof Error ? openPaymentsError.message : 'Open Payments API error'
        },
        { status: 200, headers: corsHeaders }
      );
    }

  } catch (error) {
    console.error("❌ Error creating incoming payment:", error);
    
    return NextResponse.json(
      { 
        error: "Internal server error while creating incoming payment",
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
      message: "Incoming Payment API endpoint",
      usage: "Send POST request with { amount, walletAddress, privateKey?, keyId?, description? }"
    },
    { status: 200, headers: corsHeaders }
  );
}