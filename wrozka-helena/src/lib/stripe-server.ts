import Stripe from 'stripe';

let client: Stripe | null = null;

/** Lazily create the Stripe client so builds work without secrets. */
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY is not set');
  }
  if (!client) {
    client = new Stripe(key, { apiVersion: '2025-07-30.basil' });
  }
  return client;
}
