import { NextResponse } from 'next/server';
import { aiConfigured, generateReading, parseReadingRequest, placeholderReading } from '@/lib/reading';

export const runtime = 'nodejs';

/**
 * Development helper: generate a reading without paying (used by the [DEV]
 * button). Closed in production; paid readings go through orders + webhook.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production' && process.env.ALLOW_FREE_READINGS !== '1') {
    return NextResponse.json({ error: 'Readings are available after payment.' }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = parseReadingRequest(body, { requireEmail: false });
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  if (!aiConfigured()) {
    return NextResponse.json({ answer: placeholderReading(parsed.input), note: 'No AI key configured' });
  }

  try {
    return NextResponse.json({ answer: await generateReading(parsed.input) });
  } catch (error) {
    console.error('[ai-reading] generation failed', error);
    return NextResponse.json({ error: 'Nie udało się wygenerować wróżby.' }, { status: 502 });
  }
}
