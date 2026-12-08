import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';
import { getOrder, markPaid, processOrder, publicOrder } from '@/lib/orders';

export const runtime = 'nodejs';

/**
 * Reading page polls this. Besides returning the status it:
 *  - reconciles with Stripe when the order is still pending (webhook late or missing),
 *  - (re)starts generation for paid or retryable orders.
 */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  let order = getOrder(id);
  if (!order) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const sessionId = new URL(request.url).searchParams.get('session_id');
  if (
    order.status === 'pending' &&
    sessionId &&
    sessionId === order.stripe_session_id &&
    process.env.STRIPE_SECRET_KEY
  ) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(sessionId);
      if (session.payment_status === 'paid') markPaid(id);
    } catch (err) {
      console.error(`[orders] ${id}: Stripe reconcile failed`, err);
    }
  }

  order = getOrder(id)!;
  if (order.status === 'paid' || order.status === 'failed' || order.status === 'generating') {
    void processOrder(id).catch((e) => console.error(`[orders] processOrder ${id}`, e));
  }

  return NextResponse.json(publicOrder(getOrder(id)!), { headers: { 'Cache-Control': 'no-store' } });
}
