'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { cardImageSrc, shuffleDeck, type DrawnCard } from '@/lib/tarotDeck';
import { SPREADS, type SpreadId } from '@/lib/spreads';
import { handlePayment } from '@/lib/stripe';
import TarotCardView, { CardBack, CARD_SIZES } from './TarotCardView';

type Phase = 'pick' | 'revealing' | 'revealed';

const REVEAL_STAGGER_MS = 350;
const IS_DEV = process.env.NODE_ENV !== 'production';

export default function TarotSpreadGame({ spreadId }: { spreadId: SpreadId }) {
  const spread = SPREADS[spreadId];
  const required = spread.positions.length;

  // Shuffle on the client only, so server and client HTML match.
  const [deck, setDeck] = useState<DrawnCard[]>([]);
  const [picks, setPicks] = useState<number[]>([]);
  const [phase, setPhase] = useState<Phase>('pick');
  const [revealedCount, setRevealedCount] = useState(0);

  const [form, setForm] = useState({ name: '', email: '', birthDate: '', question: '' });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [devReading, setDevReading] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setDeck(shuffleDeck());
    setPicks([]);
    setPhase('pick');
    setRevealedCount(0);
    setDevReading('');
    setFormError('');
    scrollRef.current?.scrollTo({ left: 0 });
  }, []);

  useEffect(() => {
    reset();
    return () => timers.current.forEach(clearTimeout);
  }, [reset]);

  const togglePick = (slot: number) => {
    if (phase !== 'pick') return;
    if (deck[slot]) new Image().src = cardImageSrc(deck[slot].card);
    setPicks((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : prev.length < required ? [...prev, slot] : prev
    );
  };

  const reveal = () => {
    if (picks.length !== required) return;
    setPhase('revealing');
    for (let i = 1; i <= required; i++) {
      timers.current.push(window.setTimeout(() => setRevealedCount(i), i * REVEAL_STAGGER_MS));
    }
    timers.current.push(
      window.setTimeout(() => {
        setPhase('revealed');
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, required * REVEAL_STAGGER_MS + 700)
    );
  };

  const scrollDeck = (dir: 1 | -1) => scrollRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  const drawn = picks.map((slot) => deck[slot]);

  const validate = () => {
    if (!form.name.trim()) return 'Podaj swoje imię.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return 'Podaj poprawny adres e-mail — wyślemy na niego wróżbę.';
    if (!form.question.trim()) return 'Wpisz pytanie, na które chcesz poznać odpowiedź.';
    return '';
  };

  const readingRequest = () => ({
    spreadId,
    name: form.name.trim(),
    email: form.email.trim(),
    birthDate: form.birthDate || undefined,
    question: form.question.trim(),
    cards: drawn.map((d) => ({ id: d.card.id, reversed: d.reversed })),
  });

  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    setFormError(err);
    if (err) return;
    setSubmitting(true);
    await handlePayment(spread.packageType, readingRequest());
    setSubmitting(false);
  };

  /** Local testing only: generate the reading without paying. */
  const devGenerate = async () => {
    const err = validate();
    setFormError(err);
    if (err) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/ai-reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(readingRequest()),
      });
      const data = await res.json();
      setDevReading(data.answer ?? data.error ?? 'Brak odpowiedzi.');
    } catch {
      setDevReading('Błąd połączenia z /api/ai-reading.');
    } finally {
      setSubmitting(false);
    }
  };

  const isCeltic = spreadId === 'celtic-cross';

  return (
    <div data-no-reveal>
      {/* ───── Spread board ───── */}
      <div className="rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100 border border-slate-200 px-4 py-10 sm:px-8">
        <p className="text-center font-playfair italic text-xl sm:text-2xl text-slate-800 mb-2">
          Weź głęboki oddech i skup się na swoim pytaniu
        </p>
        <p className="text-center text-xs tracking-[0.25em] text-slate-500 mb-8">
          {phase === 'pick' ? `WYBIERZ ${required} ${required === 3 ? 'KARTY' : 'KART'}` : 'TWÓJ ROZKŁAD'}
        </p>

        <div
          className="mx-auto grid gap-3 sm:gap-5 justify-center"
          style={{
            gridTemplateColumns: `repeat(${spread.cols}, auto)`,
            gridTemplateRows: `repeat(${spread.rows}, auto)`,
          }}
        >
          {spread.positions.map((pos, i) => {
            const d = drawn[i];
            const isRevealed = i < revealedCount;
            return (
              <div
                key={pos.label}
                className={`flex flex-col items-center ${pos.rotate ? 'z-10 self-center' : ''}`}
                style={{ gridColumn: pos.col, gridRow: pos.row }}
              >
                <div className={pos.rotate ? 'rotate-90 -translate-y-4 sm:-translate-y-5' : ''}>
                  {d ? (
                    <button
                      type="button"
                      onClick={() => togglePick(picks[i])}
                      disabled={phase !== 'pick'}
                      aria-label={phase === 'pick' ? `Odłóż kartę: ${pos.label}` : pos.label}
                      className="block slot-pop"
                    >
                      <TarotCardView drawn={d} revealed={isRevealed} size={isCeltic ? 'sm' : 'md'} />
                    </button>
                  ) : (
                    <div
                      className={`${CARD_SIZES[isCeltic ? 'sm' : 'md']} rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm`}
                    >
                      {i + 1}
                    </div>
                  )}
                </div>
                {!pos.rotate && (
                  <span className="mt-2 text-[10px] sm:text-xs text-slate-500 text-center max-w-[6rem] leading-tight">
                    {pos.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Progress */}
        <div className="max-w-xs mx-auto mt-8">
          <div className="flex justify-between text-sm text-slate-600 mb-2">
            <span>Wybrano kart</span>
            <span className="font-medium text-slate-900">
              {picks.length} / {required}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-slate-800 transition-all duration-500"
              style={{ width: `${(picks.length / required) * 100}%` }}
            />
          </div>
        </div>

        {/* Deck fan */}
        {phase === 'pick' && (
          <div className="relative mt-8">
            <button
              type="button"
              onClick={() => scrollDeck(-1)}
              aria-label="Przewiń w lewo"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden sm:flex w-9 h-9 rounded-full bg-white shadow items-center justify-center hover:bg-slate-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div
              ref={scrollRef}
              className="flex overflow-x-auto pb-4 pt-6 px-2 sm:px-12 scroll-smooth [scrollbar-width:thin]"
            >
              {deck.map((_, slot) => {
                const picked = picks.includes(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => togglePick(slot)}
                    disabled={picked || picks.length >= required}
                    aria-label={`Karta ${slot + 1}`}
                    className={`deck-card relative shrink-0 ${CARD_SIZES.sm} -ml-6 first:ml-0 transition-all duration-300 ${
                      picked ? 'opacity-0 -translate-y-6 pointer-events-none' : 'hover:-translate-y-4 disabled:hover:translate-y-0'
                    }`}
                  >
                    <CardBack />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => scrollDeck(1)}
              aria-label="Przewiń w prawo"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 hidden sm:flex w-9 h-9 rounded-full bg-white shadow items-center justify-center hover:bg-slate-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="text-center mt-6">
          {phase === 'pick' ? (
            <>
              <button
                type="button"
                onClick={reveal}
                disabled={picks.length !== required}
                className="px-8 py-3 rounded bg-slate-900 text-white font-medium disabled:bg-slate-400 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
              >
                Odkryj karty
              </button>
              <p className="text-sm text-slate-500 mt-2">
                {picks.length < required
                  ? `Wybierz jeszcze ${required - picks.length}`
                  : 'Gotowe — odkryj swoje karty'}
              </p>
            </>
          ) : (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 text-sm text-slate-600 underline underline-offset-4 hover:text-slate-900"
            >
              <RotateCcw className="w-4 h-4" /> Przetasuj i wylosuj ponownie
            </button>
          )}
        </div>
      </div>

      {/* ───── Card meanings + order form ───── */}
      {phase === 'revealed' && (
        <div ref={resultRef} className="mt-10 grid lg:grid-cols-5 gap-8 scroll-mt-28">
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-playfair text-2xl text-slate-900 mb-2">Twoje karty</h2>
            {spread.positions.map((pos, i) => {
              const d = drawn[i];
              return (
                <div
                  key={pos.label}
                  className="result-row flex gap-4 items-start rounded-xl bg-white border border-slate-200 p-4"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span className="shrink-0 w-7 h-7 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center">
                    {i + 1}
                  </span>
                  <img
                    src={cardImageSrc(d.card)}
                    alt=""
                    className={`shrink-0 w-12 h-20 rounded object-cover shadow ${d.reversed ? 'rotate-180' : ''}`}
                  />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                      {pos.label} · {pos.description}
                    </p>
                    <p className="font-playfair text-lg text-slate-900">
                      {d.card.namePL}
                      {d.reversed && <span className="ml-2 text-xs font-lato text-amber-700">(odwrócona)</span>}
                    </p>
                    <p className="text-sm text-slate-600">
                      {d.reversed ? d.card.meaningReversed : d.card.meaningUpright}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={pay}
            className="lg:col-span-2 rounded-2xl bg-slate-900 text-white p-6 h-fit lg:sticky lg:top-32 space-y-4"
          >
            <h2 className="font-playfair text-2xl">Pełna interpretacja</h2>
            <p className="text-sm text-slate-300">
              Same znaczenia kart to dopiero początek. Otrzymasz spójną interpretację całego rozkładu w odniesieniu do
              Twojego pytania — na ekranie i na e-mail.
            </p>
            {(['name', 'email'] as const).map((field) => (
              <input
                key={field}
                type={field === 'email' ? 'email' : 'text'}
                placeholder={field === 'name' ? 'Imię' : 'Adres e-mail'}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="w-full rounded bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-white/60"
              />
            ))}
            <label className="block text-xs text-slate-400 !mb-0">
              Data urodzenia (opcjonalnie — dla kontekstu astrologicznego)
            </label>
            <input
              type="date"
              value={form.birthDate}
              onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
              className="w-full rounded bg-white/10 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-white/60 [color-scheme:dark]"
            />
            <textarea
              rows={3}
              maxLength={400}
              placeholder="Twoje pytanie"
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
              className="w-full rounded bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-white/60 resize-none"
            />
            {formError && <p className="text-sm text-rose-300">{formError}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded bg-amber-300 text-slate-900 font-semibold py-3 hover:bg-amber-200 transition-colors disabled:opacity-60"
            >
              {submitting ? 'Przekierowuję…' : `Zamów interpretację — ${spread.pricePLN} zł`}
            </button>
            <p className="text-[11px] text-slate-400 leading-snug">
              Interpretację przygotowuje sztuczna inteligencja na podstawie wylosowanych kart. Ma charakter
              rozrywkowy i nie zastępuje porady specjalisty.
            </p>
            {IS_DEV && (
              <button
                type="button"
                onClick={devGenerate}
                disabled={submitting}
                className="w-full rounded border border-dashed border-amber-300/60 text-amber-200 text-xs py-2 hover:bg-white/5"
              >
                [DEV] Wygeneruj bez płatności
              </button>
            )}
          </form>

          {devReading && (
            <div className="lg:col-span-5 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-6">
              <p className="text-xs uppercase tracking-wider text-amber-700 mb-3">Podgląd testowy (tylko lokalnie)</p>
              <div className="whitespace-pre-wrap leading-relaxed text-slate-800">{devReading}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
