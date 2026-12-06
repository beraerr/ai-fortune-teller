import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TarotSpreadGame from './TarotSpreadGame';
import { SPREADS, type SpreadId } from '@/lib/spreads';

export interface SpreadPageContent {
  spreadId: SpreadId;
  title: string;
  lead: string;
  aboutTitle: string;
  about: string[];
  questions: string[];
  benefits: string[];
}

export default function SpreadPage({ content }: { content: SpreadPageContent }) {
  const spread = SPREADS[content.spreadId];
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="pt-14 pb-6 text-center px-6" data-no-reveal>
          <p className="hero-rise text-xs tracking-[0.3em] text-slate-500 mb-4">TAROT ONLINE</p>
          <h1 className="hero-rise hero-rise-delay-1 font-playfair italic text-4xl lg:text-5xl text-slate-900 mb-5">
            {content.title}
          </h1>
          <p className="hero-rise hero-rise-delay-2 text-slate-600 max-w-2xl mx-auto leading-relaxed">{content.lead}</p>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16" data-no-reveal>
          <div className="hero-rise hero-rise-delay-3">
            <TarotSpreadGame spreadId={content.spreadId} />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm italic text-slate-500 mb-2">Tarot — {spread.name}</p>
              <h2 className="font-playfair text-3xl text-slate-900 mb-6">{content.aboutTitle}</h2>
              {content.about.map((p) => (
                <p key={p.slice(0, 24)} className="text-slate-600 leading-relaxed mb-4">
                  {p}
                </p>
              ))}
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8">
              <h3 className="font-playfair text-xl text-slate-900 mb-5">Pozycje w rozkładzie</h3>
              <ol className="space-y-3">
                {spread.positions.map((pos, i) => (
                  <li key={pos.label} className="flex gap-3 text-slate-600">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>
                      <strong className="text-slate-800">{pos.label}</strong> — {pos.description.toLowerCase()}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 text-white">
          <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-playfair text-2xl mb-6">Czy zastanawiasz się…</h3>
              <ul className="space-y-3 text-slate-300">
                {content.questions.map((q) => (
                  <li key={q} className="flex gap-3">
                    <span className="text-amber-300">✦</span>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-playfair text-2xl mb-6">Co otrzymasz?</h3>
              <ul className="space-y-3 text-slate-300">
                {content.benefits.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="text-amber-300">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-slate-400">
                Cena pełnej interpretacji: <strong className="text-white">{spread.pricePLN} zł</strong>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
