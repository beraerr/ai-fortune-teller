'use client';

import { cardImageSrc, type DrawnCard } from '@/lib/tarotDeck';

interface Props {
  drawn?: DrawnCard;
  revealed?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/** Card sizes keep the 3:5 ratio of the Rider–Waite–Smith scans. */
export const CARD_SIZES = {
  sm: 'w-[3.3rem] h-[5.5rem] sm:w-[3.9rem] sm:h-[6.5rem]',
  md: 'w-[4.8rem] h-[8rem] sm:w-24 sm:h-40',
};

/** Card back – shared by the deck, the shuffle pile and unrevealed slots. */
export function CardBack({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 rounded-lg bg-[#0b1026] bg-[url('/card-back.svg')] bg-cover bg-center shadow-md ring-1 ring-amber-200/30 ${className}`}
    />
  );
}

/** Flippable tarot card. */
export default function TarotCardView({ drawn, revealed = false, size = 'md', className = '' }: Props) {
  const card = drawn?.card;
  return (
    <div className={`tarot-flip ${CARD_SIZES[size]} ${className}`} data-flipped={revealed && card ? '' : undefined}>
      <div className="tarot-flip-inner">
        <div className="tarot-flip-face">
          <CardBack />
        </div>
        <div className="tarot-flip-face tarot-flip-back">
          {card && (
            <img
              src={cardImageSrc(card)}
              alt={`${card.namePL}${drawn?.reversed ? ' (odwrócona)' : ''}`}
              draggable={false}
              className={`absolute inset-0 w-full h-full rounded-lg object-cover shadow-lg ring-1 ring-amber-900/20 bg-amber-50 ${
                drawn?.reversed ? 'rotate-180' : ''
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
}
