import { NextRequest, NextResponse } from 'next/server';

/**
 * Tebex Webhook Handler
 * 
 * This endpoint handles webhook events from Tebex (now Buycraft).
 * It processes payment completions and triggers role synchronization.
 * 
 * IMPORTANT: Configure this URL in your Tebex dashboard:
 * https://server.tebex.io/settings/webhooks
 * 
 * Webhook URL: https://yourdomain.com/api/tebex/webhook
 */

export async function POST(request: NextRequest) {
  try {
    // Verify Tebex secret (configure in environment variables)
    const tebexSecret = process.env.TEBEX_SECRET;
    
    if (!tebexSecret) {
      console.warn('TEBEX_SECRET not configured');
      // In production, return 401 if secret is missing
      // return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get the signature from headers
    const signature = request.headers.get('X-Tebex-Signature');
    
    // Parse the payload
    const payload = await request.json();
    
    // Verify signature (implement proper verification in production)
    // const isValid = verifySignature(payload, signature, tebexSecret);
    // if (!isValid) {
    //   return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    // }

    // Handle different event types
    switch (payload.event) {
      case 'payment_completed':
        await handlePaymentCompleted(payload);
        break;
      
      case 'payment_refunded':
        await handlePaymentRefunded(payload);
        break;
      
      case 'payment_cancelled':
        await handlePaymentCancelled(payload);
        break;
      
      default:
        console.log('Unhandled Tebex event:', payload.event);
    }

    // Return success response
    return NextResponse.json({ 
      success: true, 
      message: 'Webhook processed successfully' 
    });

  } catch (error) {
    console.error('Error processing Tebex webhook:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Handle completed payment
 * - Update purchase record in database
 * - Trigger Discord role sync
 * - Grant in-game rewards
 */
async function handlePaymentCompleted(payload: any) {
  const { player, package: pkg, transaction } = payload.data;
  
  console.log('Payment completed:', {
    playerId: player.id,
    playerName: player.name,
    packageName: pkg.name,
    amount: transaction.amount,
    currency: transaction.currency,
  });

  // TODO: Implement database update
  // await db.purchases.create({ ... })

  // TODO: Sync Discord roles
  // await syncDiscordRole(player.discord_id, pkg.discord_role_id);

  // TODO: Queue in-game reward delivery
  // await queueRewardDelivery(player.fivem_identifier, pkg.game_reward);
}

/**
 * Handle refunded payment
 * - Update purchase status
 * - Remove Discord roles if applicable
 * - Revoke in-game items
 */
async function handlePaymentRefunded(payload: any) {
  const { player, package: pkg } = payload.data;
  
  console.log('Payment refunded:', {
    playerId: player.id,
    playerName: player.name,
    packageName: pkg.name,
  });

  // TODO: Implement refund logic
  // await db.purchases.update({ status: 'refunded', ... })
  // await removeDiscordRole(player.discord_id, pkg.discord_role_id);
}

/**
 * Handle cancelled payment
 * - Update purchase status
 * - Clean up pending records
 */
async function handlePaymentCancelled(payload: any) {
  const { player, package: pkg } = payload.data;
  
  console.log('Payment cancelled:', {
    playerId: player.id,
    playerName: player.name,
    packageName: pkg.name,
  });

  // TODO: Implement cancellation logic
  // await db.purchases.update({ status: 'cancelled', ... })
}

/**
 * Verify webhook signature
 * Implement proper HMAC verification for production
 */
function verifySignature(payload: any, signature: string | null, secret: string): boolean {
  // TODO: Implement proper signature verification
  // const crypto = require('crypto');
  // const hmac = crypto.createHmac('sha256', secret);
  // hmac.update(JSON.stringify(payload));
  // const digest = hmac.digest('hex');
  // return digest === signature;
  
  return true; // Placeholder for development
}
