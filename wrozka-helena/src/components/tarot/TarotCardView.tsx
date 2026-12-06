'use client';

import { cardIndexLabel, SUIT_SYMBOL, type DrawnCard } from '@/lib/tarotDeck';

interface Props {
  drawn?: DrawnCard;
  revealed?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

const SIZES = {
  sm: 'w-14 h-[5.25rem] sm:w-16 sm:h-24',
  md: 'w-20 h-[7.5rem] sm:w-24 sm:h-36',
};

/** Card back – shared by the deck fan and unrevealed slots. */
export function CardBack({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 rounded-lg border border-amber-200/40 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 shadow-md overflow-hidden ${className}`}
    >
      <div className="absolute inset-1 rounded-md border border-amber-200/25" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-1/2 aspect-square rounded-full border border-amber-200/40 flex items-center justify-center">
          <span className="text-amber-200/80 text-lg leading-none">✦</span>
        </div>
      </div>
      <span className="absolute top-1.5 left-2 text-[8px] text-amber-200/50">✧</span>
      <span className="absolute bottom-1.5 right-2 text-[8px] text-amber-200/50">✧</span>
    </div>
  );
}

/** Flippable tarot card. */
export default function TarotCardView({ drawn, revealed = false, size = 'md', className = '' }: Props) {
  const card = drawn?.card;
  return (
    <div className={`tarot-flip ${SIZES[size]} ${className}`} data-flipped={revealed && card ? '' : undefined}>
      <div className="tarot-flip-inner">
        <div className="tarot-flip-face">
          <CardBack />
        </div>
        <div className="tarot-flip-face tarot-flip-back">
          {card && (
            <div
              className={`absolute inset-0 rounded-lg bg-gradient-to-b from-amber-50 to-orange-50 border-2 border-amber-400/70 shadow-lg flex flex-col items-center justify-between py-1.5 px-1 text-center ${
                drawn?.reversed ? 'rotate-180' : ''
              }`}
            >
              <span className="text-[10px] font-semibold text-amber-800 tracking-wider">{cardIndexLabel(card)}</span>
              <span className={`text-2xl sm:text-3xl ${card.suit === 'major' ? 'text-indigo-900' : 'text-amber-700'}`}>
                {SUIT_SYMBOL[card.suit]}
              </span>
              <span className="font-playfair text-[9px] sm:text-[10px] leading-tight text-slate-800 px-0.5">
                {card.namePL}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
