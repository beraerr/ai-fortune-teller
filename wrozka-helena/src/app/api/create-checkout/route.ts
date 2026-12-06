import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';
import { CHECKOUT_PACKAGES } from '@/lib/packages';


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const packageType: string = body.packageType;
    const customerEmail: string | undefined = body.email || body.customerEmail || undefined;
    const customerName: string = (body.name || body.customerName || '').toString().slice(0, 60);
    const cards: { id: number; reversed: boolean }[] = Array.isArray(body.cards) ? body.cards : [];

    // Validate package type
    if (!CHECKOUT_PACKAGES[packageType]) {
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
    const package_info = CHECKOUT_PACKAGES[packageType];

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'blik', 'p24'], // Polish payment methods
      line_items: [
        {
          price_data: {
            currency: 'pln',
            product_data: {
              name: `Wróżka Helena - ${package_info.name}`,
              description: 'Interpretacja przygotowana przez AI — dostępna od razu po płatności',
              images: [`${appUrl}/images/icons/tarot_tarot.jpg`],
            },
            unit_amount: package_info.amount,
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
        // Question packages: one metadata field per question.
        ...Object.fromEntries(
          (Array.isArray(body.questions) ? body.questions : [])
            .slice(0, 5)
            .map((q: unknown, i: number) => [`question_${i + 1}`, String(q).slice(0, 400)])
        ),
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
