import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { QUESTION_PACKAGES, type QuestionCount } from '@/lib/packages';
import { SPREADS, type SpreadId } from '@/lib/spreads';

export const metadata: Metadata = { title: 'Cennik | Wróżka Helena' };

const SPREAD_LINKS: Record<SpreadId, string> = {
  'three-cards': '/tarot/3-karty',
  'five-cross': '/tarot/5-kart',
  love: '/tarot/milosny',
  'celtic-cross': '/tarot/krzyz-celtycki',
  yearly: '/tarot/roczny',
};

export default function CennikPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="text-center px-6 pt-16 pb-10" data-no-reveal>
          <h1 className="hero-rise font-playfair italic text-4xl lg:text-5xl text-slate-900 mb-5">Cennik</h1>
          <p className="hero-rise hero-rise-delay-1 text-slate-600 max-w-2xl mx-auto">
            Płacisz jednorazowo za konkretną wróżbę — bez abonamentu. Odpowiedź otrzymujesz od razu po płatności.
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-16">
          <h2 className="font-playfair text-2xl text-slate-900 text-center mb-8">Pytania do Tarota</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {([1, 3, 5] as QuestionCount[]).map((n) => {
              const p = QUESTION_PACKAGES[n];
              return (
                <div key={n} className="rounded-2xl border border-slate-200 p-8 text-center">
                  <p className="text-sm uppercase tracking-wider text-slate-500 mb-2">{p.label}</p>
                  <p className="font-playfair text-4xl text-slate-900 mb-6">{p.pricePLN} zł</p>
                  <Link href={`/#zamow-${n}`} className="btn-primary inline-block w-full">
                    Zadaj pytanie
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="max-w-5xl mx-auto px-6 py-16">
            <h2 className="font-playfair text-2xl text-slate-900 text-center mb-3">Rozkłady Tarota</h2>
            <p className="text-center text-slate-600 mb-10">
              Najpierw losujesz karty (za darmo), a potem zamawiasz pełną interpretację rozkładu.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(Object.keys(SPREAD_LINKS) as SpreadId[]).map((id) => {
                const s = SPREADS[id];
                return (
                  <div key={id} className="rounded-2xl bg-white border border-slate-200 p-7 flex flex-col">
                    <p className="text-xs tracking-[0.25em] text-slate-500 mb-2">{s.positions.length} KART</p>
                    <h3 className="font-playfair text-xl text-slate-900 mb-1">{s.name}</h3>
                    <p className="font-playfair text-3xl text-slate-900 mb-6">{s.pricePLN} zł</p>
                    <Link href={SPREAD_LINKS[id]} className="mt-auto btn-primary inline-block text-center">
                      Wylosuj karty
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
