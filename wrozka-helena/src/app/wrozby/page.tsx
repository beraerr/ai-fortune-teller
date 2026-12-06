import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SPREADS, type SpreadId } from '@/lib/spreads';

export const metadata: Metadata = {
  title: 'Wróżby online — rozkłady Tarota | Wróżka Helena',
  description: 'Wybierz rozkład Tarota, wylosuj karty za darmo i zamów pełną interpretację.',
};

const ITEMS: { id: SpreadId; href: string; blurb: string }[] = [
  { id: 'three-cards', href: '/tarot/3-karty', blurb: 'Przeszłość, teraźniejszość i przyszłość. Szybka odpowiedź na jedno pytanie.' },
  { id: 'five-cross', href: '/tarot/5-kart', blurb: 'Sytuacja, przeszkoda, świadomość, nieświadomość i rada.' },
  { id: 'love', href: '/tarot/milosny', blurb: 'Ty, partner i Wasza więź — rozkład dla spraw sercowych.' },
  { id: 'celtic-cross', href: '/tarot/krzyz-celtycki', blurb: 'Dziesięć kart. Najbardziej szczegółowa analiza złożonej sprawy.' },
  { id: 'yearly', href: '/tarot/roczny', blurb: 'Dwanaście kart na dwanaście najbliższych miesięcy.' },
];

export default function WrozbyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="text-center px-6 pt-16 pb-10" data-no-reveal>
          <h1 className="hero-rise font-playfair italic text-4xl lg:text-5xl text-slate-900 mb-5">Wróżby online</h1>
          <p className="hero-rise hero-rise-delay-1 text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Wybierz rozkład i wylosuj karty — znaczenie każdej karty zobaczysz od razu, bez opłat. Pełną interpretację
            całego rozkładu w odniesieniu do Twojego pytania możesz zamówić po wylosowaniu.
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ITEMS.map(({ id, href, blurb }) => {
              const spread = SPREADS[id];
              return (
                <Link
                  key={id}
                  href={href}
                  className="group rounded-2xl border border-slate-200 p-7 hover:border-slate-900 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <p className="text-xs tracking-[0.25em] text-slate-500 mb-3">
                    {spread.positions.length} {spread.positions.length < 5 ? 'KARTY' : 'KART'}
                  </p>
                  <h2 className="font-playfair text-2xl text-slate-900 mb-3">{spread.name}</h2>
                  <p className="text-slate-600 leading-relaxed flex-1">{blurb}</p>
                  <p className="mt-6 flex items-center justify-between text-sm">
                    <span className="text-slate-500">Interpretacja: {spread.pricePLN} zł</span>
                    <span className="font-medium text-slate-900 group-hover:translate-x-1 transition-transform">
                      Wylosuj karty →
                    </span>
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
