'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import { cardImageSrc, shuffleDeck, type DrawnCard } from '@/lib/tarotDeck';
import { SPREADS, type SpreadId } from '@/lib/spreads';
import TarotCardView, { CardBack, CARD_SIZES } from './TarotCardView';
import SpreadResult from './SpreadResult';

type Phase = 'intro' | 'shuffling' | 'pick' | 'revealing' | 'revealed';

const SHUFFLE_MS = 2400;
const FLIGHT_MS = 1500;
const REVEAL_STAGGER_MS = 380;
const PILE_SIZE = 9;

interface Flight {
  slot: number;
  from: DOMRect;
  to: { cx: number; cy: number; w: number; h: number; rotate: boolean };
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A card back that glides, glowing, from the deck to its place in the spread. */
function FlyingCard({ flight, onArrive }: { flight: Flight; onArrive: (slot: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { from, to } = flight;
    const dx = to.cx - (from.left + from.width / 2);
    const dy = to.cy - (from.top + from.height / 2);
    const sx = to.w / from.width;
    const sy = to.h / from.height;
    const rot = to.rotate ? 90 : 0;

    const anim = el.animate(
      [
        { transform: 'translate(0,0) scale(1) rotate(0deg)', offset: 0 },
        { transform: `translate(${dx * 0.15}px, ${dy * 0.15 - 70}px) scale(1.45) rotate(-8deg)`, offset: 0.35 },
        { transform: `translate(${dx * 0.7}px, ${dy * 0.7 - 30}px) scale(${(1.3 + sx) / 2}) rotate(${rot / 2 + 4}deg)`, offset: 0.75 },
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy}) rotate(${rot}deg)`, offset: 1 },
      ],
      { duration: prefersReducedMotion() ? 1 : FLIGHT_MS, easing: 'cubic-bezier(0.45, 0.05, 0.25, 1)', fill: 'forwards' }
    );
    anim.onfinish = () => onArrive(flight.slot);
    return () => anim.cancel();
  }, [flight, onArrive]);

  return createPortal(
    <div
      ref={ref}
      className="fixed z-[60] pointer-events-none"
      style={{ left: flight.from.left, top: flight.from.top, width: flight.from.width, height: flight.from.height }}
    >
      <div className="absolute -inset-3 rounded-2xl flight-glow" />
      <CardBack />
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${[-20, 110, 50, -10, 100, 30, 80, 10][i]}%`,
            top: `${[10, 20, -12, 70, 85, 105, 45, 40][i]}%`,
            animationDelay: `${i * 140}ms`,
          }}
        >
          ✦
        </span>
      ))}
    </div>,
    document.body
  );
}

export default function TarotSpreadGame({ spreadId }: { spreadId: SpreadId }) {
  const spread = SPREADS[spreadId];
  const required = spread.positions.length;
  const isCeltic = spreadId === 'celtic-cross';
  const slotSize = CARD_SIZES[isCeltic ? 'sm' : 'md'];

  const [phase, setPhase] = useState<Phase>('intro');
  const [deck, setDeck] = useState<DrawnCard[]>([]);
  const [picks, setPicks] = useState<number[]>([]);
  const [arrived, setArrived] = useState<Set<number>>(new Set());
  const [flights, setFlights] = useState<Flight[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);

  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const reset = () => {
    clearTimers();
    setPhase('intro');
    setDeck([]);
    setPicks([]);
    setArrived(new Set());
    setFlights([]);
    setRevealedCount(0);
  };

  const shuffle = () => {
    setPhase('shuffling');
    timers.current.push(
      window.setTimeout(
        () => {
          setDeck(shuffleDeck());
          setPhase('pick');
        },
        prefersReducedMotion() ? 0 : SHUFFLE_MS
      )
    );
  };

  const pick = (slot: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (phase !== 'pick' || drag.current.moved) return;
    if (picks.includes(slot) || picks.length >= required) return;

    const index = picks.length;
    const target = slotRefs.current[index];
    if (!target) return;
    const t = target.getBoundingClientRect();
    // Read the rect now: React clears currentTarget before the state updater runs.
    const from = e.currentTarget.getBoundingClientRect();
    new Image().src = cardImageSrc(deck[slot].card);

    setPicks((p) => [...p, slot]);
    setFlights((f) => [
      ...f,
      {
        slot,
        from,
        to: {
          cx: t.left + t.width / 2,
          cy: t.top + t.height / 2,
          w: target.offsetWidth,
          h: target.offsetHeight,
          rotate: Boolean(spread.positions[index].rotate),
        },
      },
    ]);
  };

  const onArrive = useCallback((slot: number) => {
    setArrived((a) => new Set(a).add(slot));
    setFlights((f) => f.filter((fl) => fl.slot !== slot));
  }, []);

  const allArrived = picks.length === required && picks.every((s) => arrived.has(s));

  const reveal = () => {
    if (!allArrived) return;
    setPhase('revealing');
    for (let i = 1; i <= required; i++) {
      timers.current.push(window.setTimeout(() => setRevealedCount(i), i * REVEAL_STAGGER_MS));
    }
    timers.current.push(
      window.setTimeout(() => {
        setPhase('revealed');
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, required * REVEAL_STAGGER_MS + 800)
    );
  };

  // Mouse drag-to-scroll for the deck (touch devices scroll natively).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !scrollRef.current) return;
    drag.current = { active: true, moved: false, x: e.clientX, left: scrollRef.current.scrollLeft };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active || !scrollRef.current) return;
    const delta = e.clientX - d.x;
    if (Math.abs(delta) > 5) d.moved = true;
    scrollRef.current.scrollLeft = d.left - delta;
  };
  const endDrag = () => {
    drag.current.active = false;
    // Let the click that ends a drag see `moved`, then clear it.
    window.setTimeout(() => (drag.current.moved = false), 0);
  };

  const scrollDeck = (dir: 1 | -1) => scrollRef.current?.scrollBy({ left: dir * 260, behavior: 'smooth' });

  const drawn = picks.map((slot) => deck[slot]);

  return (
    <div data-no-reveal>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100 border border-slate-200 px-3 py-10 sm:px-8">
        <p className="text-center font-playfair italic text-xl sm:text-2xl text-slate-800 mb-2 max-w-2xl mx-auto px-2">
          {phase === 'intro' || phase === 'shuffling' ? spread.shufflePrompt : 'Weź głęboki oddech i wybierz karty, które Cię przyciągają'}
        </p>
        <p className="text-center text-xs tracking-[0.25em] text-slate-500 mb-8">
          {phase === 'pick'
            ? `WYBIERZ ${required} ${required < 5 ? 'KARTY' : 'KART'}`
            : phase === 'intro' || phase === 'shuffling'
              ? 'TASOWANIE'
              : 'TWÓJ ROZKŁAD'}
        </p>

        {/* ───── Spread board ───── */}
        <div
          className="mx-auto grid gap-3 sm:gap-5 justify-center"
          style={{ gridTemplateColumns: `repeat(${spread.cols}, auto)`, gridTemplateRows: `repeat(${spread.rows}, auto)` }}
        >
          {spread.positions.map((pos, i) => {
            const slot = picks[i];
            const d = slot !== undefined ? deck[slot] : undefined;
            const landed = slot !== undefined && arrived.has(slot);
            const incoming = slot !== undefined && !landed;
            return (
              <div
                key={pos.label}
                className={`flex flex-col items-center ${pos.rotate ? 'z-10 self-center' : ''}`}
                style={{ gridColumn: pos.col, gridRow: pos.row }}
              >
                <div className={pos.rotate ? 'rotate-90 -translate-y-4 sm:-translate-y-5' : ''}>
                  {landed && d ? (
                    <div className="slot-arrive rounded-lg">
                      <TarotCardView drawn={d} revealed={i < revealedCount} size={isCeltic ? 'sm' : 'md'} />
                    </div>
                  ) : (
                    <div
                      ref={(el) => {
                        slotRefs.current[i] = el;
                      }}
                      className={`${slotSize} rounded-lg border-2 border-dashed flex items-center justify-center text-sm transition-colors duration-500 ${
                        incoming
                          ? 'border-amber-300 bg-amber-100/40 text-amber-500'
                          : i === picks.length && phase === 'pick'
                            ? 'border-slate-400 text-slate-500 slot-next'
                            : 'border-slate-300 text-slate-400'
                      }`}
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

        {/* ───── Shuffle pile ───── */}
        {(phase === 'intro' || phase === 'shuffling') && (
          <div className="mt-10 flex flex-col items-center">
            <div className={`relative ${CARD_SIZES.md} ${phase === 'shuffling' ? 'pile-shuffling' : 'pile-idle'}`}>
              {Array.from({ length: PILE_SIZE }, (_, i) => (
                <div
                  key={i}
                  className="pile-card absolute inset-0"
                  style={
                    {
                      '--i': i,
                      '--dir': i % 2 ? 1 : -1,
                      transform: `translate(${(i - PILE_SIZE / 2) * 0.6}px, ${-i * 1.2}px) rotate(${(i % 3) - 1}deg)`,
                      animationDelay: `${i * 45}ms`,
                    } as React.CSSProperties
                  }
                >
                  <CardBack />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={shuffle}
              disabled={phase === 'shuffling'}
              className="mt-10 inline-flex items-center gap-2 px-8 py-3 rounded-full bg-slate-900 text-amber-100 font-medium shadow-lg shadow-indigo-900/20 hover:bg-slate-800 transition-colors disabled:opacity-70"
            >
              <Sparkles className={`w-4 h-4 ${phase === 'shuffling' ? 'animate-spin' : ''}`} />
              {phase === 'shuffling' ? 'Tasuję karty…' : 'Potasuj karty'}
            </button>
          </div>
        )}

        {/* ───── Deck ───── */}
        {phase === 'pick' && (
          <div className="relative mt-8 -mx-3 sm:mx-0">
            <button
              type="button"
              onClick={() => scrollDeck(-1)}
              aria-label="Przewiń w lewo"
              className="absolute left-1 top-1/2 -translate-y-1/2 z-20 hidden sm:flex w-8 h-8 rounded-full bg-white/90 shadow items-center justify-center hover:bg-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div
              ref={scrollRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerLeave={endDrag}
              className="deck-scroller flex overflow-x-auto pt-8 pb-5 px-10 select-none cursor-grab active:cursor-grabbing"
            >
              {deck.map((_, slot) => {
                const taken = picks.includes(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={(e) => pick(slot, e)}
                    disabled={taken || picks.length >= required}
                    aria-label={`Karta ${slot + 1}`}
                    className={`deck-card relative shrink-0 ${CARD_SIZES.sm} -ml-[2.45rem] sm:-ml-[2.95rem] first:ml-0 ${
                      taken ? 'invisible' : ''
                    }`}
                    style={{ animationDelay: `${slot * 9}ms` }}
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
              className="absolute right-1 top-1/2 -translate-y-1/2 z-20 hidden sm:flex w-8 h-8 rounded-full bg-white/90 shadow items-center justify-center hover:bg-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ───── Actions ───── */}
        {phase !== 'intro' && phase !== 'shuffling' && (
          <div className="text-center mt-6">
            {phase === 'pick' ? (
              <>
                <button
                  type="button"
                  onClick={reveal}
                  disabled={!allArrived}
                  className="px-8 py-3 rounded bg-slate-900 text-white font-medium disabled:bg-slate-400 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
                >
                  Odkryj karty
                </button>
                <p className="text-sm text-slate-500 mt-2">
                  {picks.length < required
                    ? `Wybierz jeszcze ${required - picks.length} · ${picks.length} / ${required}`
                    : allArrived
                      ? 'Karty są na swoich miejscach'
                      : 'Karty zajmują swoje miejsca…'}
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
        )}
      </div>

      {flights.map((f) => (
        <FlyingCard key={f.slot} flight={f} onArrive={onArrive} />
      ))}

      {phase === 'revealed' && <SpreadResult spreadId={spreadId} drawn={drawn} resultRef={resultRef} />}
    </div>
  );
}
