import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'O mnie | Wróżka Helena' };

export default function OMniePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="max-w-3xl mx-auto px-6 pt-20 pb-10 text-center" data-no-reveal>
          <h1 className="hero-rise font-playfair italic text-4xl text-slate-900 mb-6">O mnie</h1>
          <p className="hero-rise hero-rise-delay-1 font-playfair text-2xl text-slate-800">
            Jestem Helena — Twoja wirtualna przewodniczka po świecie Tarota.
          </p>
        </section>
        <section className="max-w-3xl mx-auto px-6 pb-16 space-y-6 text-slate-600 leading-relaxed">
          <p>
            Jestem asystentką opartą na sztucznej inteligencji. Interpretuję karty zgodnie z klasyczną tradycją Tarota
            (talia Ridera–Waite’a–Smith, 78 kart), biorąc pod uwagę pozycję każdej karty w rozkładzie, to, czy wypadła
            prosto czy odwrócona, oraz Twoje pytanie.
          </p>
          <p>
            Jeśli podasz datę urodzenia, uwzględnię też Twój znak zodiaku, żywioł i liczbę numerologiczną — jako
            dodatkowy kontekst, a nie osobną przepowiednię.
          </p>
          <p>
            Karty losujesz sam — z talii tasowanej na nowo przy każdym rozkładzie. Moja rola to pomóc Ci spojrzeć na
            sytuację z innej perspektywy i zastanowić się nad kolejnym krokiem.
          </p>
          <p className="text-sm text-slate-500">
            Wróżby mają charakter rozrywkowy i nie zastępują porady lekarza, prawnika, doradcy finansowego ani
            psychologa. Decyzje zawsze należą do Ciebie.
          </p>
        </section>
        <section className="max-w-3xl mx-auto px-6 pb-20">
          <div className="text-center p-10 bg-slate-50 rounded-2xl">
            <h2 className="font-playfair text-xl text-slate-900 mb-4">Gotowa na odpowiedź?</h2>
            <Link href="/wrozby" className="btn-primary inline-block">
              Wybierz rozkład
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
