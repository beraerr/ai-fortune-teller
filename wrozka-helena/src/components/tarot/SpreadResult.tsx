'use client';

import { useState } from 'react';
import { cardImageSrc, type DrawnCard } from '@/lib/tarotDeck';
import { SPREADS, type SpreadId } from '@/lib/spreads';
import { handlePayment } from '@/lib/stripe';

const IS_DEV = process.env.NODE_ENV !== 'production';

interface Props {
  spreadId: SpreadId;
  drawn: DrawnCard[];
  resultRef: React.RefObject<HTMLDivElement>;
}

/** Card meanings for the drawn spread plus the order form for the full reading. */
export default function SpreadResult({ spreadId, drawn, resultRef }: Props) {
  const spread = SPREADS[spreadId];
  const [form, setForm] = useState({ name: '', email: '', birthDate: '', question: '' });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [devReading, setDevReading] = useState('');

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

  return (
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
  );
}
