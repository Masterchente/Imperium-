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

// Handle POST request to create outgoing payment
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
      sendingWalletAddress, 
      receivingPaymentUrl,
      privateKey,
      keyId,
      amount 
    } = inputBodyObj;
    
    if (!sendingWalletAddress || !receivingPaymentUrl) {
      return NextResponse.json(
        { error: "Please provide sendingWalletAddress and receivingPaymentUrl parameters" },
        { status: 400, headers: corsHeaders }
      );
    }

    console.log("📤 Creating outgoing payment:", {
      sendingWalletAddress,
      receivingPaymentUrl,
      amount,
      hasPrivateKey: !!privateKey,
      hasKeyId: !!keyId
    });

    // If we don't have real credentials, return mock response
    if (!privateKey || !keyId) {
      const mockOutgoingPayment = {
        id: `https://wallet.interledger-test.dev/outgoing-payments/${Date.now()}`,
        walletAddress: sendingWalletAddress,
        receiver: receivingPaymentUrl,
        quoteId: `quote_${Date.now()}`,
        receiveAmount: {
          assetCode: "USD",
          assetScale: 2,
          value: (parseFloat(amount || "0") * 100).toString()
        },
        status: "PENDING",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      console.log("✅ Mock outgoing payment created:", mockOutgoingPayment.id);

      return NextResponse.json(
        { 
          success: true,
          outgoingPayment: mockOutgoingPayment,
          message: "Mock outgoing payment created successfully",
          interactUrl: `https://wallet.interledger-test.dev/interact/${Date.now()}`
        },
        { status: 200, headers: corsHeaders }
      );
    }

    // Real implementation following the example
    try {
      // Step 1: Create authenticated client
      const client = await createAuthenticatedClient({
        walletAddressUrl: sendingWalletAddress.startsWith('$') ? 
          sendingWalletAddress.replace('$', 'https://') : sendingWalletAddress,
        privateKey: privateKey,
        keyId: keyId,
      });

      // Step 2: Get wallet addresses
      const sendingWallet = await client.walletAddress.get({
        url: sendingWalletAddress.startsWith('$') ? 
          sendingWalletAddress.replace('$', 'https://') : sendingWalletAddress,
      });

      console.log("✅ Got sending wallet address:", sendingWallet.id);

      // Step 3: Get a quote grant
      const quoteGrant = await client.grant.request(
        {
          url: sendingWallet.authServer,
        },
        {
          access_token: {
            access: [
              {
                type: "quote",
                actions: ["create", "read"],
              },
            ],
          },
        }
      );

      console.log("✅ Got quote grant");

      // Step 4: Create a quote
      if (!('access_token' in quoteGrant)) {
        throw new Error('Invalid quote grant: missing access_token');
      }

      const quote = await client.quote.create(
        {
          url: sendingWallet.resourceServer,
          accessToken: quoteGrant.access_token.value,
        },
        {
          walletAddress: sendingWallet.id,
          receiver: receivingPaymentUrl,
          method: "ilp",
        }
      );

      console.log("✅ Got quote:", quote.id);

      // Step 5: Start the grant process for outgoing payments
      const outgoingPaymentGrant = await client.grant.request(
        {
          url: sendingWallet.authServer,
        },
        {
          access_token: {
            access: [
              {
                type: "outgoing-payment",
                actions: ["read", "create"],
                limits: {
                  debitAmount: {
                    assetCode: quote.debitAmount.assetCode,
                    assetScale: quote.debitAmount.assetScale,
                    value: quote.debitAmount.value,
                  },
                },
                identifier: sendingWallet.id,
              },
            ],
          },
          interact: {
            start: ["redirect"],
          },
        }
      );

      console.log("✅ Got pending outgoing payment grant");

      // Return the interaction URL for user approval
      return NextResponse.json(
        { 
          success: true,
          quote,
          grant: outgoingPaymentGrant,
          interactUrl: ('interact' in outgoingPaymentGrant && outgoingPaymentGrant.interact?.redirect) || null,
          message: "Outgoing payment grant created. User interaction required.",
          continueUrl: ('continue' in outgoingPaymentGrant) ? outgoingPaymentGrant.continue?.uri : null,
          continueToken: ('continue' in outgoingPaymentGrant) ? outgoingPaymentGrant.continue?.access_token?.value : null
        },
        { status: 200, headers: corsHeaders }
      );

    } catch (openPaymentsError) {
      console.error("❌ Open Payments error:", openPaymentsError);
      
      return NextResponse.json(
        { 
          error: "Failed to create outgoing payment with Open Payments API",
          details: openPaymentsError instanceof Error ? openPaymentsError.message : 'Open Payments API error',
          fallback: true
        },
        { status: 500, headers: corsHeaders }
      );
    }

  } catch (error) {
    console.error("❌ Error creating outgoing payment:", error);
    
    return NextResponse.json(
      { 
        error: "Internal server error while creating outgoing payment",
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
      message: "Outgoing Payment API endpoint",
      usage: "Send POST request with { sendingWalletAddress, receivingPaymentUrl, privateKey?, keyId?, amount? }"
    },
    { status: 200, headers: corsHeaders }
  );
}