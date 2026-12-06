import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';

// Pricing packages matching the website
const PRICING_PACKAGES = {
  '1-question': { price: 1400, name: '1 pytanie', description: 'Odpowiedź w 15 minut' }, // 14 PLN in grosz
  '3-questions': { price: 2900, name: '3 pytania', description: 'Odpowiedź w 25 minut' }, // 29 PLN in grosz
  '5-questions': { price: 3900, name: '5 pytań', description: 'Odpowiedź w 30 minut' }, // 39 PLN in grosz
  '3-cards': { price: 5000, name: '3 Karty', description: 'Odpowiedź do 30m' },
  '5-cards': { price: 8000, name: '5 Kart', description: 'Odpowiedź do 1h' },
  'love-tarot': { price: 9000, name: 'Tarot Miłosny', description: 'Odpowiedź do 2h' },
  'celtic-cross': { price: 20000, name: 'Krzyż Celtycki', description: 'Odpowiedź do 12h' },
  'yearly': { price: 24000, name: 'Tarot Roczny', description: 'Odpowiedź do 24h' }
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const packageType: string = body.packageType;
    const customerEmail: string | undefined = body.email || body.customerEmail || undefined;
    const customerName: string = (body.name || body.customerName || '').toString().slice(0, 60);
    const cards: { id: number; reversed: boolean }[] = Array.isArray(body.cards) ? body.cards : [];

    // Validate package type
    if (!PRICING_PACKAGES[packageType as keyof typeof PRICING_PACKAGES]) {
      return NextResponse.json(
        { error: 'Invalid package type' },
        { status: 400 }
      );
    }

    // Check for Stripe secret key
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: 'Stripe not configured' },
        { status: 500 }
      );
    }

    const stripe = getStripe();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const package_info = PRICING_PACKAGES[packageType as keyof typeof PRICING_PACKAGES];

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'blik', 'p24'], // Polish payment methods
      line_items: [
        {
          price_data: {
            currency: 'pln',
            product_data: {
              name: `Wróżka Helena - ${package_info.name}`,
              description: package_info.description,
              images: [`${appUrl}/images/icons/tarot_tarot.jpg`],
            },
            unit_amount: package_info.price,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${appUrl}/dziekujemy?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/cennik`,
      customer_email: customerEmail,
      // Everything needed to generate the reading after payment (Stripe limit: 500 chars per value).
      metadata: {
        package_type: packageType,
        spread_id: String(body.spreadId ?? '').slice(0, 40),
        customer_name: customerName,
        birth_date: String(body.birthDate ?? '').slice(0, 10),
        question: String(body.question ?? '').slice(0, 400),
        cards: cards.map((c) => `${Number(c.id)}${c.reversed ? 'r' : ''}`).join(',').slice(0, 200),
      },
    });

    return NextResponse.json({ url: session.url });

  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
