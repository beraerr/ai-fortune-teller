import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { REVIEWS, reviewStats } from '@/lib/reviews';

export const metadata: Metadata = { title: 'Opinie | Wróżka Helena' };

const fmt = (iso: string) => new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  return (
    <span className={`tracking-wider ${className}`} aria-label={`${rating} na 5`}>
      <span className="text-amber-400">{'★'.repeat(rating)}</span>
      <span className="text-slate-300">{'★'.repeat(5 - rating)}</span>
    </span>
  );
}

const AVATAR_TINTS = ['from-indigo-500 to-purple-600', 'from-amber-400 to-orange-500', 'from-rose-400 to-pink-600', 'from-teal-400 to-cyan-600', 'from-slate-600 to-slate-900'];

export default function OpiniePage() {
  const { count, average, distribution } = reviewStats();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="text-center px-6 pt-16 pb-6" data-no-reveal>
          <h1 className="hero-rise font-playfair italic text-4xl lg:text-5xl text-slate-900 mb-5">Opinie</h1>
          <p className="hero-rise hero-rise-delay-1 text-slate-600 max-w-2xl mx-auto">
            Co mówią osoby, które wylosowały swoje karty u Heleny.
          </p>
          <p className="hero-rise hero-rise-delay-2 text-xs text-slate-400 mt-3">
            Przykładowe opinie — treści demonstracyjne projektu portfolio.
          </p>
        </section>

        {/* Summary */}
        <section className="max-w-3xl mx-auto px-6 pb-14">
          <div className="rounded-2xl border border-slate-200 p-8 grid sm:grid-cols-2 gap-8 items-center">
            <div className="text-center">
              <p className="font-playfair text-6xl text-slate-900">{average.toFixed(1).replace('.', ',')}</p>
              <Stars rating={Math.round(average)} className="text-2xl" />
              <p className="text-sm text-slate-500 mt-2">{count} opinii</p>
            </div>
            <div className="space-y-2">
              {distribution.map((d) => (
                <div key={d.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-6 text-slate-600">{d.stars}★</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(d.count / count) * 100}%` }} />
                  </div>
                  <span className="w-6 text-right text-slate-500">{d.count}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [&>*]:mb-6">
            {REVIEWS.map((r, i) => (
              <figure key={`${r.name}-${r.date}`} className="break-inside-avoid rounded-2xl border border-slate-200 p-6 bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <Stars rating={r.rating} />
                  <span className="text-[11px] uppercase tracking-wider text-amber-700">{r.service}</span>
                </div>
                <blockquote className="text-slate-700 leading-relaxed mb-5">„{r.text}”</blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-full bg-gradient-to-br ${AVATAR_TINTS[i % AVATAR_TINTS.length]} text-white text-sm font-semibold flex items-center justify-center`}>
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-slate-900">{r.name}, {r.city}</span>
                    <span className="block text-xs text-slate-500">{fmt(r.date)}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/wrozby" className="btn-primary inline-block">Wylosuj swoje karty</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
