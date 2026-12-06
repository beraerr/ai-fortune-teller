'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getCardById } from '@/lib/tarotDeck';
import { SPREADS, type SpreadId } from '@/lib/spreads';
import type { PublicOrder } from '@/lib/orders';
import TarotCardView from './TarotCardView';

const POLL_MS = 2500;
const PENDING_PATIENCE_MS = 3 * 60 * 1000;

const WAITING_LINES = [
  'Helena rozkłada Twoje karty…',
  'Odczytuje znaczenie każdej pozycji…',
  'Łączy karty w jedną opowieść…',
  'Szuka odpowiedzi na Twoje pytanie…',
  'Jeszcze chwila — dopisuje wskazówki…',
];

export default function ReadingView({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [line, setLine] = useState(0);
  const [revealed, setRevealed] = useState(0);
  const [pendingTooLong, setPendingTooLong] = useState(false);
  const started = useRef(Date.now());

  // Poll until the order is final.
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get('session_id');
    const url = `/api/orders/${orderId}${sessionId ? `?session_id=${encodeURIComponent(sessionId)}` : ''}`;
    let timer: number | undefined;
    let cancelled = false;

    const poll = async () => {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        if (res.ok) {
          const data: PublicOrder = await res.json();
          if (cancelled) return;
          setOrder(data);
          if (data.status === 'ready' || data.status === 'failed' || data.status === 'expired') return;
          if (data.status === 'pending' && Date.now() - started.current > PENDING_PATIENCE_MS) setPendingTooLong(true);
        }
      } catch {
        // Network hiccup: keep polling.
      }
      if (!cancelled) timer = window.setTimeout(poll, POLL_MS);
    };
    poll();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [orderId]);

  // Rotating "Helena is reading" lines.
  useEffect(() => {
    if (order?.status === 'ready') return;
    const t = window.setInterval(() => setLine((l) => (l + 1) % WAITING_LINES.length), 3200);
    return () => clearInterval(t);
  }, [order?.status]);

  // Flip the cards one by one once the reading is ready.
  useEffect(() => {
    if (order?.status !== 'ready') return;
    const total = order.cards.length;
    const timers = Array.from({ length: total }, (_, i) => window.setTimeout(() => setRevealed(i + 1), 300 + i * 350));
    return () => timers.forEach(clearTimeout);
  }, [order?.status, order?.cards.length]);

  if (notFound) {
    return (
      <Shell title="Nie znaleziono wróżby">
        <p className="text-slate-600">Ten link jest nieprawidłowy. Sprawdź adres z wiadomości e-mail.</p>
      </Shell>
    );
  }

  if (!order) return <Shell title="Wczytuję…"><Waiting line={WAITING_LINES[0]} /></Shell>;

  const spread = order.spreadId ? SPREADS[order.spreadId as SpreadId] : undefined;
  const cards = order.cards.map(({ id, reversed }) => ({ card: getCardById(id)!, reversed }));
  const labels = spread ? spread.positions.map((p) => p.label) : order.questions.map((_, i) => `Pytanie ${i + 1}`);
  const small = cards.length > 5;

  return (
    <Shell title={order.title} subtitle={`Przygotowana dla: ${order.name}`}>
      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-12">
        {cards.map((d, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className={order.status === 'ready' ? '' : 'pile-idle'}>
              <TarotCardView drawn={d} revealed={order.status === 'ready' && i < revealed} size={small ? 'sm' : 'md'} />
            </div>
            <span className="mt-2 text-[10px] sm:text-xs text-slate-500 max-w-[6rem] text-center leading-tight">
              {labels[i]}
            </span>
          </div>
        ))}
      </div>

      {order.status === 'pending' && (
        <>
          <Waiting line="Potwierdzamy płatność…" />
          {pendingTooLong && (
            <p className="mt-6 text-sm text-slate-500">
              Płatność wciąż nie została potwierdzona. Jeśli zapłaciłaś/eś, wróżba pojawi się tutaj i w e-mailu, gdy tylko
              bank ją zaksięguje. W razie problemów <Link href="/kontakt" className="underline">napisz do nas</Link>.
            </p>
          )}
        </>
      )}

      {(order.status === 'paid' || order.status === 'generating') && <Waiting line={WAITING_LINES[line]} />}

      {order.status === 'expired' && (
        <div className="text-slate-600 space-y-4">
          <p>Płatność nie została zakończona, więc wróżba nie została przygotowana.</p>
          <Link href="/wrozby" className="btn-primary inline-block">Spróbuj ponownie</Link>
        </div>
      )}

      {order.status === 'failed' && (
        <div className="text-slate-600 space-y-4">
          <p>
            Przepraszamy — nie udało się przygotować wróżby. Twoja płatność jest bezpieczna:{' '}
            <Link href="/kontakt" className="underline">napisz do nas</Link>, a przygotujemy ją ręcznie lub zwrócimy
            pieniądze.
          </p>
        </div>
      )}

      {order.status === 'ready' && order.reading && (
        <article className="reading-text text-left max-w-2xl mx-auto">
          {order.questions.length === 1 && (
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-6 text-center">
              Twoje pytanie: <span className="normal-case tracking-normal italic">„{order.questions[0]}”</span>
            </p>
          )}
          {order.reading.split(/\n{2,}/).map((p, i) => (
            <p
              key={i}
              className="result-row text-slate-700 leading-[1.85] text-[17px] mb-5 first-of-type:first-letter:font-playfair first-of-type:first-letter:text-5xl first-of-type:first-letter:float-left first-of-type:first-letter:mr-2 first-of-type:first-letter:leading-none first-of-type:first-letter:text-slate-900"
              style={{ animationDelay: `${cards.length * 350 + 300 + i * 120}ms` }}
            >
              {p}
            </p>
          ))}
          <div className="mt-12 pt-8 border-t border-slate-200 text-center space-y-4">
            <p className="text-sm text-slate-500">Kopię wróżby wysłaliśmy na Twój adres e-mail. Ten link pozostaje aktywny.</p>
            <Link href="/wrozby" className="btn-primary inline-block">Wylosuj kolejny rozkład</Link>
            <p className="text-[11px] text-slate-400">
              Wróżbę przygotowała sztuczna inteligencja na podstawie wylosowanych kart. Ma charakter rozrywkowy.
            </p>
          </div>
        </article>
      )}
    </Shell>
  );
}

function Shell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16 text-center" data-no-reveal>
      <p className="text-xs tracking-[0.3em] text-slate-500 mb-3">TWOJA WRÓŻBA</p>
      <h1 className="font-playfair italic text-4xl text-slate-900 mb-1">{title}</h1>
      {subtitle && <p className="font-playfair text-lg text-slate-600 mb-10">{subtitle}</p>}
      {!subtitle && <div className="mb-10" />}
      {children}
    </section>
  );
}

function Waiting({ line }: { line: string }) {
  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <div className="relative w-14 h-14">
        <span className="absolute inset-0 rounded-full border-2 border-amber-300/40" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-amber-400 animate-spin" />
        <span className="absolute inset-0 flex items-center justify-center text-amber-500 sparkle !static !text-lg">✦</span>
      </div>
      <p key={line} className="result-row font-playfair italic text-lg text-slate-700">
        {line}
      </p>
    </div>
  );
}
