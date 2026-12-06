import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { getCardById, type DrawnCard } from '@/lib/tarotDeck';
import { SPREADS, type SpreadId } from '@/lib/spreads';
import { createUserProfile, getAstrologicalContext } from '@/lib/seedData';

export const runtime = 'nodejs';

interface ReadingBody {
  spreadId?: string;
  name?: string;
  birthDate?: string;
  question?: string;
  cards?: { id: number; reversed: boolean }[];
}

const IS_PROD = process.env.NODE_ENV === 'production';

/**
 * Generates a tarot reading.
 *
 * In production this endpoint is closed until the paid flow (Stripe webhook →
 * reading) is in place; set ALLOW_FREE_READINGS=1 only for a staging server.
 */
export async function POST(request: Request) {
  if (IS_PROD && process.env.ALLOW_FREE_READINGS !== '1') {
    return NextResponse.json({ error: 'Readings are available after payment.' }, { status: 403 });
  }

  let body: ReadingBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const validation = validate(body);
  if ('error' in validation) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }
  const { spreadId, name, question, birthDate, drawn } = validation;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    if (IS_PROD) {
      return NextResponse.json({ error: 'OPENAI_API_KEY is not configured' }, { status: 500 });
    }
    return NextResponse.json({
      answer: mockReading(name, spreadId, drawn),
      note: 'MOCK — set OPENAI_API_KEY in .env.local for a real AI reading',
    });
  }

  try {
    const answer = await generateReading({ apiKey, spreadId, name, question, birthDate, drawn });
    return NextResponse.json({ answer });
  } catch (error) {
    console.error('AI reading failed:', error);
    return NextResponse.json({ error: 'Nie udało się wygenerować wróżby. Spróbuj ponownie.' }, { status: 502 });
  }
}

type Valid = { spreadId: SpreadId; name: string; question: string; birthDate?: string; drawn: DrawnCard[] };

function validate(body: ReadingBody): Valid | { error: string } {
  const spreadId = body.spreadId as SpreadId;
  const spread = SPREADS[spreadId];
  if (!spread) return { error: 'Unknown spreadId' };

  const name = body.name?.trim().slice(0, 60);
  if (!name) return { error: 'Name is required' };

  const question = body.question?.trim().slice(0, 400);
  if (!question) return { error: 'Question is required' };

  const cards = body.cards ?? [];
  if (cards.length !== spread.positions.length) {
    return { error: `Spread ${spreadId} needs ${spread.positions.length} cards` };
  }
  const ids = new Set<number>();
  const drawn: DrawnCard[] = [];
  for (const c of cards) {
    const card = getCardById(c.id);
    if (!card || ids.has(c.id)) return { error: 'Invalid or duplicate card' };
    ids.add(c.id);
    drawn.push({ card, reversed: Boolean(c.reversed) });
  }

  const birthDate = body.birthDate && /^\d{4}-\d{2}-\d{2}$/.test(body.birthDate) ? body.birthDate : undefined;
  return { spreadId, name, question, birthDate, drawn };
}

function describeCards(spreadId: SpreadId, drawn: DrawnCard[]): string {
  return SPREADS[spreadId].positions
    .map((pos, i) => {
      const { card, reversed } = drawn[i];
      const meaning = reversed ? card.meaningReversed : card.meaningUpright;
      return `${i + 1}. ${pos.label} (${pos.description}): ${card.namePL}${reversed ? ' — ODWRÓCONA' : ''} — ${meaning}`;
    })
    .join('\n');
}

async function generateReading(args: {
  apiKey: string;
  spreadId: SpreadId;
  name: string;
  question: string;
  birthDate?: string;
  drawn: DrawnCard[];
}): Promise<string> {
  const { apiKey, spreadId, name, question, birthDate, drawn } = args;
  const spread = SPREADS[spreadId];
  const astro = birthDate ? getAstrologicalContext(createUserProfile(name, '', '', birthDate)) : '';
  const wordTarget = spread.positions.length >= 10 ? '700–900' : spread.positions.length >= 5 ? '450–600' : '350–450';

  const systemPrompt = `Jesteś Heleną — wirtualną tarocistką serwisu Wróżka Helena. Tworzysz interpretacje rozkładów Tarota.

ZASADY:
1. Karty są centrum interpretacji. Każda karta i jej pozycja w rozkładzie wpływa na całość; karta odwrócona ma znaczenie odwrócone.
2. Łącz karty w jedną spójną historię odnoszącą się do pytania — nie wypisuj listy.
3. Dane astrologiczne (jeśli są) traktuj jako modyfikator energii kart, w 1–2 zdaniach wplecionych w tekst.
4. Dawaj praktyczne, konkretne wskazówki, ale nie składaj obietnic ani gwarancji.
5. Nie udzielaj porad medycznych, prawnych ani finansowych. Jeśli pytanie dotyczy zdrowia, prawa lub pieniędzy, łagodnie zaznacz, że w tej sprawie warto porozmawiać ze specjalistą.
6. Zwracaj się do osoby po imieniu, ciepło i bezpośrednio.

STRUKTURA: krótkie przywitanie i odniesienie do pytania → interpretacja rozkładu jako jednej historii → konkretne wskazówki → krótkie podsumowanie.
Długość: ${wordTarget} słów. Pisz po polsku. Bez nagłówków markdown.`;

  const userPrompt = `Imię: ${name}
Pytanie: ${question}
Rozkład: ${spread.name}

Wylosowane karty:
${describeCards(spreadId, drawn)}
${astro ? `\n${astro}` : ''}`;

  const openai = new OpenAI({ apiKey });
  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.85,
    max_tokens: spread.positions.length >= 10 ? 1600 : 1000,
  });

  const text = completion.choices[0]?.message?.content?.trim();
  if (!text) throw new Error('Empty completion');
  return text;
}

/** Deterministic placeholder used only in local development without an API key. */
function mockReading(name: string, spreadId: SpreadId, drawn: DrawnCard[]): string {
  return `${name},

[TEKST TESTOWY — brak OPENAI_API_KEY]

${describeCards(spreadId, drawn)}

Tu pojawi się pełna interpretacja wygenerowana przez AI.`;
}
