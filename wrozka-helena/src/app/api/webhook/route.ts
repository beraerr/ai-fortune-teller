import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe-server';
import { markExpired, markPaid, processOrder } from '@/lib/orders';

export const runtime = 'nodejs';

/**
 * Stripe webhook. Subscribe to:
 *   checkout.session.completed, checkout.session.async_payment_succeeded,
 *   checkout.session.async_payment_failed, checkout.session.expired
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 });

  const signature = request.headers.get('stripe-signature');
  if (!signature) return NextResponse.json({ error: 'Missing signature' }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(await request.text(), signature, secret);
  } catch (err) {
    console.error('[webhook] signature verification failed', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  const orderId = session.metadata?.order_id || session.client_reference_id;
  if (!orderId) {
    // Not one of our checkout sessions — acknowledge so Stripe stops retrying.
    return NextResponse.json({ received: true, ignored: true });
  }

  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded':
      if (session.payment_status === 'paid') {
        markPaid(orderId);
        // Long-running Node server (VPS): generate after responding; the reading
        // page's polling also calls processOrder, so nothing is lost on restart.
        void processOrder(orderId).catch((e) => console.error(`[webhook] processOrder ${orderId}`, e));
      }
      break;
    case 'checkout.session.async_payment_failed':
    case 'checkout.session.expired':
      markExpired(orderId);
      break;
  }

  return NextResponse.json({ received: true });
}
