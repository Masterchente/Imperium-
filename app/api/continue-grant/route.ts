import { NextRequest, NextResponse } from 'next/server';
import { 
  createAuthenticatedClient, 
  OpenPaymentsClientError,
  isFinalizedGrant 
} from '@interledger/open-payments';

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

// Handle POST request to continue grant and finalize payment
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
    const { 
      continueUrl,
      continueToken,
      sendingWalletAddress,
      quoteId,
      privateKey,
      keyId
    } = inputBodyObj;
    
    if (!continueUrl || !continueToken || !sendingWalletAddress || !quoteId) {
      return NextResponse.json(
        { error: "Missing required parameters: continueUrl, continueToken, sendingWalletAddress, quoteId" },
        { status: 400, headers: corsHeaders }
      );
    }

    console.log("🔄 Continuing grant and finalizing payment:", {
      continueUrl,
      sendingWalletAddress,
      quoteId,
      hasPrivateKey: !!privateKey,
      hasKeyId: !!keyId
    });

    // If we don't have real credentials, return mock response
    if (!privateKey || !keyId) {
      const mockFinalizedPayment = {
        id: `https://wallet.interledger-test.dev/outgoing-payments/${Date.now()}`,
        walletAddress: sendingWalletAddress,
        quoteId: quoteId,
        status: "COMPLETED",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      console.log("✅ Mock payment finalized:", mockFinalizedPayment.id);

      return NextResponse.json(
        { 
          success: true,
          outgoingPayment: mockFinalizedPayment,
          message: "Mock payment completed successfully"
        },
        { status: 200, headers: corsHeaders }
      );
    }

    // Real implementation
    try {
      // Step 1: Create authenticated client
      const client = await createAuthenticatedClient({
        walletAddressUrl: sendingWalletAddress.startsWith('$') ? 
          sendingWalletAddress.replace('$', 'https://') : sendingWalletAddress,
        privateKey: privateKey,
        keyId: keyId,
      });

      // Step 2: Continue the grant
      let finalizedOutgoingPaymentGrant;

      try {
        finalizedOutgoingPaymentGrant = await client.grant.continue({
          url: continueUrl,
          accessToken: continueToken,
        });
      } catch (err) {
        if (err instanceof OpenPaymentsClientError) {
          console.error("❌ Grant continuation error - user probably hasn't accepted the grant");
          return NextResponse.json(
            { 
              error: "Grant continuation failed. User probably hasn't accepted the grant or it has expired.",
              details: err.message
            },
            { status: 400, headers: corsHeaders }
          );
        }
        throw err;
      }

      if (!isFinalizedGrant(finalizedOutgoingPaymentGrant)) {
        console.error("❌ Grant not finalized");
        return NextResponse.json(
          { 
            error: "Grant not finalized. User probably hasn't accepted the grant.",
          },
          { status: 400, headers: corsHeaders }
        );
      }

      console.log("✅ Got finalized outgoing payment grant");

      // Step 3: Get sending wallet address
      const sendingWallet = await client.walletAddress.get({
        url: sendingWalletAddress.startsWith('$') ? 
          sendingWalletAddress.replace('$', 'https://') : sendingWalletAddress,
      });

      // Step 4: Create the outgoing payment
      const outgoingPayment = await client.outgoingPayment.create(
        {
          url: sendingWallet.resourceServer,
          accessToken: finalizedOutgoingPaymentGrant.access_token.value,
        },
        {
          walletAddress: sendingWallet.id,
          quoteId: quoteId,
        }
      );

      console.log("✅ Created outgoing payment:", outgoingPayment.id);

      return NextResponse.json(
        { 
          success: true,
          outgoingPayment,
          grant: finalizedOutgoingPaymentGrant,
          message: "Payment completed successfully. Funds will now move between wallets."
        },
        { status: 200, headers: corsHeaders }
      );

    } catch (openPaymentsError) {
      console.error("❌ Open Payments error:", openPaymentsError);
      
      return NextResponse.json(
        { 
          error: "Failed to finalize payment with Open Payments API",
          details: openPaymentsError instanceof Error ? openPaymentsError.message : 'Open Payments API error'
        },
        { status: 500, headers: corsHeaders }
      );
    }

  } catch (error) {
    console.error("❌ Error continuing grant:", error);
    
    return NextResponse.json(
      { 
        error: "Internal server error while continuing grant",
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
      message: "Continue Grant API endpoint",
      usage: "Send POST request with { continueUrl, continueToken, sendingWalletAddress, quoteId, privateKey?, keyId? }"
    },
    { status: 200, headers: corsHeaders }
  );
}