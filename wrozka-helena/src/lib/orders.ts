import { randomUUID } from 'node:crypto';
import { getDb } from './db';
import { emailConfigured, sendReadingEmail } from './email';
import {
  aiConfigured,
  fromStored,
  generateReading,
  placeholderReading,
  toStored,
  type ReadingInput,
  type StoredCard,
} from './reading';
import { SPREADS, type SpreadId } from './spreads';
import { CHECKOUT_PACKAGES } from './packages';

export type OrderStatus = 'pending' | 'paid' | 'generating' | 'ready' | 'failed' | 'expired';

interface OrderRow {
  id: string;
  status: OrderStatus;
  package_type: string;
  spread_id: string | null;
  name: string;
  email: string;
  birth_date: string | null;
  questions: string;
  cards: string;
  amount: number;
  currency: string;
  stripe_session_id: string | null;
  reading: string | null;
  error: string | null;
  attempts: number;
  created_at: string;
  updated_at: string;
  paid_at: string | null;
  ready_at: string | null;
  emailed_at: string | null;
}

const MAX_ATTEMPTS = 3;
const STALE_GENERATION_MS = 3 * 60 * 1000;
const now = () => new Date().toISOString();

export function createOrder(input: ReadingInput, email: string, packageType: string): OrderRow {
  const pkg = CHECKOUT_PACKAGES[packageType];
  if (!pkg) throw new Error(`Unknown package ${packageType}`);
  const ts = now();
  const row: OrderRow = {
    id: randomUUID(),
    status: 'pending',
    package_type: packageType,
    spread_id: input.spreadId ?? null,
    name: input.name,
    email,
    birth_date: input.birthDate ?? null,
    questions: JSON.stringify(input.questions),
    cards: JSON.stringify(toStored(input.cards)),
    amount: pkg.amount,
    currency: 'pln',
    stripe_session_id: null,
    reading: null,
    error: null,
    attempts: 0,
    created_at: ts,
    updated_at: ts,
    paid_at: null,
    ready_at: null,
    emailed_at: null,
  };
  getDb()
    .prepare(
      `INSERT INTO orders (id, status, package_type, spread_id, name, email, birth_date, questions, cards, amount, currency,
         attempts, created_at, updated_at)
       VALUES (@id, @status, @package_type, @spread_id, @name, @email, @birth_date, @questions, @cards, @amount, @currency,
         @attempts, @created_at, @updated_at)`
    )
    .run(row);
  return row;
}

export function attachSession(orderId: string, sessionId: string) {
  getDb().prepare('UPDATE orders SET stripe_session_id = ?, updated_at = ? WHERE id = ?').run(sessionId, now(), orderId);
}

export function getOrder(id: string): OrderRow | undefined {
  return getDb().prepare('SELECT * FROM orders WHERE id = ?').get(id) as OrderRow | undefined;
}

/** pending/expired → paid. Returns true if this call changed the status. */
export function markPaid(orderId: string): boolean {
  const ts = now();
  const r = getDb()
    .prepare(`UPDATE orders SET status = 'paid', paid_at = ?, updated_at = ? WHERE id = ? AND status IN ('pending', 'expired')`)
    .run(ts, ts, orderId);
  return r.changes > 0;
}

export function markExpired(orderId: string) {
  getDb().prepare(`UPDATE orders SET status = 'expired', updated_at = ? WHERE id = ? AND status = 'pending'`).run(now(), orderId);
}

function inputOf(o: OrderRow): ReadingInput {
  return {
    name: o.name,
    birthDate: o.birth_date ?? undefined,
    spreadId: (o.spread_id as SpreadId) ?? undefined,
    questions: JSON.parse(o.questions) as string[],
    cards: fromStored(JSON.parse(o.cards) as StoredCard[]),
  };
}

export function orderTitle(o: Pick<OrderRow, 'spread_id' | 'package_type'>): string {
  if (o.spread_id && SPREADS[o.spread_id as SpreadId]) return SPREADS[o.spread_id as SpreadId].name;
  return CHECKOUT_PACKAGES[o.package_type]?.name ?? 'Wróżba';
}

/**
 * Generates the reading for a paid order and e-mails it. Safe to call many times
 * and from several places (webhook, status polling): the UPDATE below lets only
 * one caller claim the order.
 */
export async function processOrder(orderId: string): Promise<void> {
  const ts = now();
  const staleBefore = new Date(Date.now() - STALE_GENERATION_MS).toISOString();
  const claim = getDb()
    .prepare(
      `UPDATE orders SET status = 'generating', attempts = attempts + 1, updated_at = ?
       WHERE id = ? AND attempts < ? AND (
         status = 'paid' OR status = 'failed' OR (status = 'generating' AND updated_at < ?)
       )`
    )
    .run(ts, orderId, MAX_ATTEMPTS, staleBefore);
  if (claim.changes === 0) return;

  const order = getOrder(orderId)!;
  let reading: string;
  try {
    const input = inputOf(order);
    if (!aiConfigured() && process.env.NODE_ENV !== 'production') {
      console.warn(`[orders] ${orderId}: no AI key configured — storing a placeholder reading (development only)`);
      reading = placeholderReading(input);
    } else {
      reading = await generateReading(input);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[orders] ${orderId}: generation failed (attempt ${order.attempts})`, err);
    getDb()
      .prepare(`UPDATE orders SET status = 'failed', error = ?, updated_at = ? WHERE id = ?`)
      .run(message.slice(0, 500), now(), orderId);
    return;
  }

  const done = now();
  getDb()
    .prepare(`UPDATE orders SET status = 'ready', reading = ?, error = NULL, ready_at = ?, updated_at = ? WHERE id = ?`)
    .run(reading, done, done, orderId);

  await emailReading(orderId);
}

async function emailReading(orderId: string) {
  const order = getOrder(orderId);
  if (!order?.reading || order.emailed_at) return;
  if (!emailConfigured()) {
    console.warn(`[orders] ${orderId}: RESEND_API_KEY/EMAIL_FROM not set — reading was NOT e-mailed`);
    return;
  }
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  try {
    await sendReadingEmail({
      to: order.email,
      name: order.name,
      title: orderTitle(order),
      reading: order.reading,
      url: `${base}/wrozba/${order.id}`,
    });
    getDb().prepare('UPDATE orders SET emailed_at = ?, updated_at = ? WHERE id = ?').run(now(), now(), orderId);
  } catch (err) {
    console.error(`[orders] ${orderId}: e-mail failed`, err);
    getDb()
      .prepare('UPDATE orders SET error = ?, updated_at = ? WHERE id = ?')
      .run(`email: ${err instanceof Error ? err.message : String(err)}`.slice(0, 500), now(), orderId);
  }
}

/** What the reading page may see (no e-mail, no internal errors). */
export function publicOrder(o: OrderRow) {
  const failedForGood = o.status === 'failed' && o.attempts >= MAX_ATTEMPTS;
  return {
    id: o.id,
    status: failedForGood ? ('failed' as const) : o.status === 'failed' ? ('generating' as const) : o.status,
    title: orderTitle(o),
    spreadId: o.spread_id,
    name: o.name,
    questions: JSON.parse(o.questions) as string[],
    cards: JSON.parse(o.cards) as StoredCard[],
    reading: o.status === 'ready' ? o.reading : null,
    createdAt: o.created_at,
  };
}

export type PublicOrder = ReturnType<typeof publicOrder>;
