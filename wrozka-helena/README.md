# Wróżka Helena — AI Tarot

Next.js 15 (App Router) + Tailwind. Tarot readings generated with OpenAI, payments via Stripe Checkout (card, BLIK, Przelewy24).

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional for local testing
npm run dev                  # http://localhost:3000
```

Without `OPENAI_API_KEY` the reading is a placeholder. In development each tarot page shows a
**[DEV] Wygeneruj bez płatności** button under the order form, so the whole game can be tested
without Stripe. The button and the free `/api/ai-reading` access do not exist in production builds.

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
| `src/app/api/ai-reading` | Reading generation (closed in production until the paid flow is done) |
| `src/app/api/create-checkout` | Stripe Checkout session; reading details travel in metadata |

## Before going live

- Paid flow: webhook → generate reading → store → show on `/dziekujemy` + e-mail
- Final texts for `/regulamin` and `/polityka-prywatnosci`
- `NEXT_PUBLIC_CONTACT_EMAIL`
