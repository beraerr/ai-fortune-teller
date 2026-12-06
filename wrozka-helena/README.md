# Wróżka Helena — AI Tarot

Next.js 15 (App Router) + Tailwind. Tarot readings generated with Claude (or OpenAI), payments via Stripe Checkout
(card, BLIK, Przelewy24), orders in SQLite, e-mail via Resend.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional for local testing
npm run dev                  # http://localhost:3000
```

Without `ANTHROPIC_API_KEY` the reading is a placeholder. In development each tarot page shows a
**[DEV] Wygeneruj bez płatności** button under the order form, so the whole game can be tested
without Stripe. The button and the free `/api/ai-reading` access do not exist in production builds.

## Payment flow

1. The browser posts the drawn cards (spreads) or questions (packages) to `/api/create-checkout`.
   The order is stored in SQLite (`DATA_DIR/orders.db`, status `pending`) and a Stripe Checkout session is created.
2. Stripe redirects to `/wrozba/<orderId>`, which polls `/api/orders/<orderId>`.
3. `/api/webhook` (`checkout.session.completed` / `async_payment_succeeded`) marks the order `paid` and starts
   generation. If the webhook is late, the polling endpoint checks the session with Stripe itself.
4. The reading is stored (`ready`) and e-mailed. Failed generations are retried (max 3 attempts).

### Test payments locally

```bash
# terminal 1
npm run dev
# terminal 2 (Stripe CLI: https://docs.stripe.com/stripe-cli)
stripe login
stripe listen --forward-to localhost:3000/api/webhook   # prints whsec_... → STRIPE_WEBHOOK_SECRET in .env.local
```

Pay with test card `4242 4242 4242 4242`, any future date, any CVC.

### Stripe webhook in production

Dashboard → Developers → Webhooks → endpoint `https://<domain>/api/webhook` with events
`checkout.session.completed`, `checkout.session.async_payment_succeeded`,
`checkout.session.async_payment_failed`, `checkout.session.expired`.

## Production build

```bash
npm run build
node .next/standalone/server.js   # copy .next/static and public/ next to it, see Next.js "standalone" docs
```

## Structure

| Path | What |
| --- | --- |
| `src/lib/tarotDeck.ts` | Full 78-card deck, shuffle (crypto RNG) with reversed cards |
| `src/lib/spreads.ts` | Spread definitions: positions, grid layout, price |
| `src/lib/packages.ts` | Question packages + single price table used by checkout |
| `src/components/tarot/` | `TarotSpreadGame` (the game), `SpreadPage` (page shell), card view |
| `src/components/ScrollReveal.tsx` | Site-wide scroll animations (`data-reveal`, `data-no-reveal`) |
| `src/lib/reading.ts` | Request validation, prompt, Claude/OpenAI call |
| `src/lib/cardImagery.ts` | What each card depicts (fed to the AI) |
| `src/lib/orders.ts`, `db.ts` | Orders in SQLite, generation + e-mail (`processOrder`) |
| `src/app/api/create-checkout` | Creates the order + Stripe Checkout session |
| `src/app/api/webhook` | Stripe webhook → paid → generate |
| `src/app/api/orders/[id]` | Status for the reading page (also reconciles with Stripe) |
| `src/app/wrozba/[id]` | The customer's reading page |
| `src/app/api/ai-reading` | Dev-only free reading (403 in production) |

## Before going live

- Resend account + verified sending domain (`RESEND_API_KEY`, `EMAIL_FROM`)
- Stripe live keys + production webhook
- Final texts for `/regulamin` and `/polityka-prywatnosci`
- `NEXT_PUBLIC_CONTACT_EMAIL`
