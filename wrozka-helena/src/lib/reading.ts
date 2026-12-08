import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { CARD_IMAGERY } from './cardImagery';
import { getCardById, shuffleDeck, type DrawnCard } from './tarotDeck';
import { SPREADS, type SpreadId } from './spreads';
import { createUserProfile, getAstrologicalContext } from './seedData';

/** Everything needed to write one reading. */
export interface ReadingInput {
  name: string;
  birthDate?: string;
  /** Spread reading: one question + one card per position. */
  spreadId?: SpreadId;
  /** Question package: one card per question (same order). */
  questions: string[];
  cards: DrawnCard[];
}

export type StoredCard = { id: number; reversed: boolean };

export const toStored = (cards: DrawnCard[]): StoredCard[] => cards.map((c) => ({ id: c.card.id, reversed: c.reversed }));

export function fromStored(cards: StoredCard[]): DrawnCard[] {
  return cards.map(({ id, reversed }) => {
    const card = getCardById(id);
    if (!card) throw new Error(`Unknown card id ${id}`);
    return { card, reversed };
  });
}

/** Server-side draw for question packages: one distinct card per question. */
export const drawCards = (count: number): DrawnCard[] => shuffleDeck().slice(0, count);

// ───────────────────────── validation ─────────────────────────

export type ParsedRequest =
  | { ok: true; input: ReadingInput; email: string; packageType: string }
  | { ok: false; error: string };

const QUESTION_PACKAGE_TYPES: Record<number, string> = { 1: '1-question', 3: '3-questions', 5: '5-questions' };

/**
 * Validates a reading request coming from the browser.
 * Spread orders bring their drawn cards; question packages get cards drawn here.
 */
export function parseReadingRequest(body: Record<string, unknown>, opts: { requireEmail: boolean }): ParsedRequest {
  const name = String(body.name ?? '').trim().slice(0, 60);
  if (!name) return { ok: false, error: 'Name is required' };

  const email = String(body.email ?? '').trim().slice(0, 200);
  if (opts.requireEmail && !/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: 'Valid email is required' };

  const birthDateRaw = String(body.birthDate ?? '');
  const birthDate = /^\d{4}-\d{2}-\d{2}$/.test(birthDateRaw) ? birthDateRaw : undefined;

  const spreadId = body.spreadId as SpreadId | undefined;
  if (spreadId) {
    const spread = SPREADS[spreadId];
    if (!spread) return { ok: false, error: 'Unknown spreadId' };
    const question = String(body.question ?? '').trim().slice(0, 400);
    if (!question) return { ok: false, error: 'Question is required' };

    const raw = Array.isArray(body.cards) ? (body.cards as StoredCard[]) : [];
    if (raw.length !== spread.positions.length) {
      return { ok: false, error: `Spread ${spreadId} needs ${spread.positions.length} cards` };
    }
    const ids = new Set(raw.map((c) => Number(c.id)));
    if (ids.size !== raw.length || raw.some((c) => !getCardById(Number(c.id)))) {
      return { ok: false, error: 'Invalid or duplicate card' };
    }
    const cards = fromStored(raw.map((c) => ({ id: Number(c.id), reversed: Boolean(c.reversed) })));
    return { ok: true, email, packageType: spread.packageType, input: { name, birthDate, spreadId, questions: [question], cards } };
  }

  const questions = (Array.isArray(body.questions) ? body.questions : [])
    .map((q) => String(q).trim().slice(0, 400))
    .filter(Boolean);
  const packageType = QUESTION_PACKAGE_TYPES[questions.length];
  if (!packageType) return { ok: false, error: 'Send 1, 3 or 5 questions' };

  return { ok: true, email, packageType, input: { name, birthDate, questions, cards: drawCards(questions.length) } };
}

// ───────────────────────── prompt ─────────────────────────

function describeCard(d: DrawnCard): string {
  const meaning = d.reversed ? d.card.meaningReversed : d.card.meaningUpright;
  return `${d.card.namePL}${d.reversed ? ' — ODWRÓCONA' : ''}
   Znaczenie: ${meaning}
   Obraz na karcie: ${CARD_IMAGERY[d.card.id]}`;
}

function buildPrompt(input: ReadingInput): { system: string; user: string; maxTokens: number } {
  const astro = input.birthDate ? getAstrologicalContext(createUserProfile(input.name, '', '', input.birthDate)) : '';
  const cardCount = input.cards.length;

  const system = `Jesteś Heleną — tarocistką z ponad dwudziestoletnim doświadczeniem, autorką serwisu Wróżka Helena. Piszesz interpretacje Tarota (talia Ridera–Waite'a–Smith) dla osób, które zapłaciły za wróżbę i oczekują osobistej, starannej odpowiedzi.

ZASADY:
1. Karty są centrum interpretacji. Uwzględnij pozycję każdej karty; karta odwrócona ma znaczenie odwrócone.
2. Odwołuj się do obrazów na kartach — klient widzi je na ekranie (np. „spójrz na horyzont tej karty…”). Rób to naturalnie, nie przy każdej karcie.
3. Łącz karty w jedną spójną historię, która odpowiada na pytanie. Nie wypisuj listy znaczeń.
4. Dane astrologiczne (jeśli są) wpleć w 1–2 zdaniach jako dodatkowy kontekst.
5. Dawaj konkretne, praktyczne wskazówki. Nie składaj obietnic ani gwarancji.
6. Tylko jeśli pytanie wprost dotyczy zdrowia, sprawy sądowej lub dużej decyzji finansowej, dodaj jedno krótkie zdanie, że warto porozmawiać też ze specjalistą — najwyżej raz w całej wróżbie. W pozostałych przypadkach nie odsyłaj do specjalistów.
7. Zwracaj się do osoby po imieniu, ciepło i bezpośrednio, w formie „Ty”.
8. Pisz po polsku, akapitami, bez nagłówków markdown, bez list punktowanych i bez emoji.
9. Pisz w pierwszej osobie jako Helena. Nie wspominaj o sztucznej inteligencji, modelach ani o tym, jak powstał tekst.`;

  let user: string;
  let words: string;

  if (input.spreadId) {
    const spread = SPREADS[input.spreadId];
    const lines = spread.positions.map((pos, i) => `${i + 1}. ${pos.label} (${pos.description}): ${describeCard(input.cards[i])}`);
    words = cardCount >= 10 ? '700–900' : cardCount >= 5 ? '450–600' : '350–450';
    user = `Imię: ${input.name}
Pytanie: ${input.questions[0]}
Rozkład: ${spread.name}

Wylosowane karty:
${lines.join('\n\n')}
${astro ? `\n${astro}\n` : ''}
Struktura: krótkie powitanie i nawiązanie do pytania → interpretacja rozkładu jako jednej historii → konkretne wskazówki → krótkie podsumowanie. Długość: ${words} słów — nie przekraczaj górnej granicy.`;
  } else {
    const lines = input.questions.map((q, i) => `Pytanie ${i + 1}: ${q}\nKarta: ${describeCard(input.cards[i])}`);
    words = input.questions.length === 1 ? '250–350' : `${input.questions.length * 140}–${input.questions.length * 180}`;
    user = `Imię: ${input.name}
Dla każdego pytania wylosowano jedną kartę.

${lines.join('\n\n')}
${astro ? `\n${astro}\n` : ''}
Struktura: krótkie powitanie → odpowiedź na każde pytanie po kolei (zacznij akapit od „Pytanie ${input.questions.length > 1 ? 'N' : '1'}:” i nazwy karty) → krótkie podsumowanie. Łączna długość: ${words} słów — nie przekraczaj górnej granicy.`;
  }

  // Polish needs ~2.5 tokens/word; leave generous headroom so a reading is never cut off.
  return { system, user, maxTokens: cardCount >= 10 ? 5000 : 3500 };
}

// ───────────────────────── providers ─────────────────────────

export class ReadingConfigError extends Error {}

function provider(): 'anthropic' | 'openai' {
  const p = (process.env.AI_PROVIDER || 'anthropic').toLowerCase();
  if (p !== 'anthropic' && p !== 'openai') throw new ReadingConfigError(`Unknown AI_PROVIDER "${p}"`);
  return p;
}

/** True when the configured provider has an API key. */
export function aiConfigured(): boolean {
  return provider() === 'anthropic' ? Boolean(process.env.ANTHROPIC_API_KEY) : Boolean(process.env.OPENAI_API_KEY);
}

/** Generates the reading text. Throws on any provider error — callers decide how to report it. */
export async function generateReading(input: ReadingInput): Promise<string> {
  const { system, user, maxTokens } = buildPrompt(input);

  let text: string | undefined;
  if (provider() === 'anthropic') {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new ReadingConfigError('ANTHROPIC_API_KEY is not set');
    const client = new Anthropic({ apiKey });
    const msg = await client.messages.create({
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: user }],
    });
    if (msg.stop_reason === 'max_tokens') throw new Error('Reading was cut off (max_tokens)');
    text = msg.content
      .filter((b): b is Anthropic.TextBlock => b.type === 'text')
      .map((b) => b.text)
      .join('')
      .trim();
  } else {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new ReadingConfigError('OPENAI_API_KEY is not set');
    const client = new OpenAI({ apiKey });
    const res = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      max_tokens: maxTokens,
      temperature: 0.9,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    });
    if (res.choices[0]?.finish_reason === 'length') throw new Error('Reading was cut off (length)');
    text = res.choices[0]?.message?.content?.trim();
  }

  if (!text) throw new Error('AI returned an empty reading');
  return text;
}

/** Local-development placeholder when no AI key is configured. Never used in production. */
export function placeholderReading(input: ReadingInput): string {
  return `${input.name},\n\n[TEKST TESTOWY — brak klucza API dla AI_PROVIDER]\n\n${input.cards
    .map((d, i) => `${i + 1}. ${d.card.namePL}${d.reversed ? ' (odwrócona)' : ''}`)
    .join('\n')}`;
}
