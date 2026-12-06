import { cardImageSrc, getCardById } from '@/lib/tarotDeck';

/** Blog cover: a tarot card scan on a dark, glowing background. */
export default function CardCover({ cardId, className = '' }: { cardId: number; className?: string }) {
  const card = getCardById(cardId)!;
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#0b1026] via-indigo-950 to-[#0b1026] flex items-center justify-center ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(252,211,77,0.25),transparent_60%)]" />
      <img
        src={cardImageSrc(card)}
        alt={card.namePL}
        className="relative h-[82%] w-auto rounded-md shadow-2xl shadow-black/50 ring-1 ring-amber-200/30 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
      />
    </div>
  );
}
