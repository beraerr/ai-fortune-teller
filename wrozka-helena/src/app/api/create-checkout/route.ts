import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';
import { CHECKOUT_PACKAGES } from '@/lib/packages';
import { parseReadingRequest } from '@/lib/reading';
import { attachSession, createOrder } from '@/lib/orders';

export const runtime = 'nodejs';

/**
 * Creates the order (with the drawn cards and questions) and a Stripe Checkout
 * session for it. The reading is generated only after Stripe confirms payment.
 */
export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: 'Payments are not configured (STRIPE_SECRET_KEY)' }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = parseReadingRequest(body, { requireEmail: true });
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const pkg = CHECKOUT_PACKAGES[parsed.packageType];
  const order = createOrder(parsed.input, parsed.email, parsed.packageType);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const backTo = parsed.input.spreadId ? request.headers.get('referer') || `${appUrl}/wrozby` : `${appUrl}/#zamow`;

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      // No payment_method_types: Stripe shows every method enabled in Dashboard → Settings → Payment methods
      // that supports PLN (card, BLIK, Przelewy24, Apple/Google Pay…). Hard-coding them breaks checkout when one is off.
      locale: 'pl',
      customer_email: parsed.email,
      client_reference_id: order.id,
      metadata: { order_id: order.id, package_type: parsed.packageType },
      payment_intent_data: { metadata: { order_id: order.id } },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'pln',
            unit_amount: pkg.amount,
            product_data: {
              name: `Wróżka Helena — ${pkg.name}`,
              description: 'Twoja wróżba Tarota — dostępna od razu po płatności',
              images: [`${appUrl}/images/icons/tarot_tarot.jpg`],
            },
          },
        },
      ],
      success_url: `${appUrl}/wrozba/${order.id}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: backTo,
      // Stripe turns Managed Payments (merchant of record, +3.5% fee, needs a product tax code)
      // on by default for new accounts. We sell as ourselves, so switch it off per session.
      // Not in this SDK version's types yet, hence the cast.
      ...({ managed_payments: { enabled: false } } as Record<string, unknown>),
    });
    attachSession(order.id, session.id);
    return NextResponse.json({ url: session.url, orderId: order.id });
  } catch (error) {
    console.error(`[checkout] order ${order.id}: Stripe session failed`, error);
    return NextResponse.json({ error: 'Nie udało się rozpocząć płatności. Spróbuj ponownie.' }, { status: 502 });
  }
}
