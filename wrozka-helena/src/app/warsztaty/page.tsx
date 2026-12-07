import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { cardImageSrc, getCardById } from '@/lib/tarotDeck';

export const metadata: Metadata = {
  title: 'Warsztaty Tarota — naucz się czytać karty | Wróżka Helena',
  description:
    'Warsztaty czytania Tarota dla początkujących i średniozaawansowanych: 78 kart, karty odwrócone, rozkłady i praktyka w małych grupach.',
};

const card = (id: number) => getCardById(id)!;

const AUDIENCE = [
  {
    cardId: 0,
    title: 'Zaczynasz od zera',
    text: 'Nigdy nie trzymałaś talii w dłoniach albo masz ją od lat, ale nie wiesz, od czego zacząć. Przejdziemy razem przez wszystko krok po kroku.',
  },
  {
    cardId: 2,
    title: 'Chcesz czytać dla siebie',
    text: 'Szukasz narzędzia do refleksji, porannego rytuału albo sposobu, by spojrzeć na swoje decyzje z innej perspektywy.',
  },
  {
    cardId: 9,
    title: 'Chcesz uporządkować wiedzę',
    text: 'Znasz znaczenia kart z książek i internetu, ale brakuje Ci pewności przy łączeniu ich w spójną historię.',
  },
];

const OUTCOMES = [
  'Rozpoznawać i rozumieć wszystkie 78 kart talii Ridera–Waite’a–Smith',
  'Czytać obraz karty, a nie tylko zapamiętane znaczenie',
  'Interpretować karty odwrócone bez strachu',
  'Układać i czytać rozkład 3 kart, krzyż z 5 kart i krzyż celtycki',
  'Łączyć karty w jedną opowieść odpowiadającą na pytanie',
  'Formułować dobre pytania — dla siebie i dla innych',
  'Prowadzić odczyt z empatią i szacunkiem dla drugiej osoby',
];

const MODULES = [
  {
    cardId: 1,
    title: 'Fundamenty',
    points: [
      'Struktura talii: Wielkie i Małe Arkana, cztery kolory i żywioły',
      'Historia talii i jej twórczyni, Pameli Colman Smith',
      'Jak tasować, jak pytać, jak przygotować się do odczytu',
    ],
  },
  {
    cardId: 0,
    title: 'Wielkie Arkana',
    points: [
      'Podróż Błazna: 22 karty jako opowieść o życiu',
      'Symbole, kolory i postacie na kartach',
      'Ćwiczenie: karta dnia i dziennik Tarota',
    ],
  },
  {
    cardId: 36,
    title: 'Małe Arkana i karty dworskie',
    points: [
      'Numerologia kart: co mówi As, a co Dziesiątka',
      'Buławy, Kielichy, Miecze i Monety w codziennym życiu',
      'Paź, Rycerz, Królowa i Król: osoby czy energie?',
    ],
  },
  {
    cardId: 21,
    title: 'Rozkłady i praktyka',
    points: [
      'Karty odwrócone i karty powtarzające się',
      'Rozkład 3 kart, krzyż z 5 kart, krzyż celtycki',
      'Odczyty w parach i omówienie w grupie',
    ],
  },
];

const FORMAT = [
  { label: 'Grupa', value: 'do 8 osób' },
  { label: 'Spotkania', value: '4 × 3 godziny' },
  { label: 'Forma', value: 'Warszawa lub online' },
  { label: 'Materiały', value: 'skrypt i karty ćwiczeń' },
];

const FAQ = [
  {
    q: 'Czy muszę mieć własną talię?',
    a: 'Nie jest to konieczne, choć bardzo pomaga. Na warsztatach pracujemy na talii Ridera–Waite’a–Smith; jeśli nie masz własnej, podpowiemy, którą wybrać.',
  },
  {
    q: 'Czy potrzebuję „daru”?',
    a: 'Nie. Czytanie Tarota to umiejętność: znajomość symboli, uważność i praktyka. Intuicja rozwija się razem z doświadczeniem.',
  },
  {
    q: 'Czy nauczę się przepowiadać przyszłość?',
    a: 'Uczymy Tarota jako narzędzia refleksji i rozmowy: karty pomagają zobaczyć sytuację z innej strony i zastanowić się nad kolejnym krokiem.',
  },
  {
    q: 'Czy warsztaty są dla osób, które już znają karty?',
    a: 'Tak. Moduły 3 i 4 są szczególnie przydatne, jeśli znasz podstawy, ale chcesz pewniej łączyć karty w rozkładach.',
  },
];

function CardImg({ id, className = '' }: { id: number; className?: string }) {
  const c = card(id);
  return <img src={cardImageSrc(c)} alt={c.namePL} className={`rounded-md shadow-xl ${className}`} />;
}

export default function WarsztatyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#0b1026] via-indigo-950 to-[#0b1026] text-white" data-no-reveal>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(252,211,77,0.18),transparent_55%)]" />
          <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="hero-rise text-xs tracking-[0.3em] text-amber-200/80 mb-4">WARSZTATY TAROTA</p>
              <h1 className="hero-rise hero-rise-delay-1 font-playfair italic text-4xl lg:text-5xl leading-tight mb-6">
                Naucz się czytać karty — i słuchać tego, co mówią
              </h1>
              <p className="hero-rise hero-rise-delay-2 text-slate-300 leading-relaxed mb-8 max-w-lg">
                Praktyczne warsztaty czytania Tarota w małych grupach. Bez tajemniczych formułek i bez „daru” — z wiedzą o
                symbolach, dużą ilością ćwiczeń i przestrzenią na Twoje pytania.
              </p>
              <div className="hero-rise hero-rise-delay-3 flex flex-wrap gap-4">
                <Link href="#zapisy" className="rounded-full bg-amber-300 text-slate-900 font-semibold px-8 py-3 hover:bg-amber-200 transition-colors">
                  Zapisz się na listę
                </Link>
                <Link href="#program" className="rounded-full border border-white/30 px-8 py-3 hover:bg-white/10 transition-colors">
                  Zobacz program
                </Link>
              </div>
            </div>
            <div className="hero-rise hero-rise-delay-2 relative h-80 lg:h-96 flex items-center justify-center">
              {[
                { id: 1, cls: '-rotate-12 -translate-x-24 translate-y-4' },
                { id: 17, cls: 'z-10 -translate-y-2' },
                { id: 2, cls: 'rotate-12 translate-x-24 translate-y-4' },
              ].map(({ id, cls }) => (
                <div key={id} className={`absolute transition-transform duration-500 hover:-translate-y-6 ${cls}`}>
                  <CardImg id={id} className="w-36 lg:w-44 ring-1 ring-amber-200/40 shadow-black/60" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Audience */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="font-playfair text-3xl text-slate-900 text-center mb-3">Dla kogo są warsztaty?</h2>
          <p className="text-center text-slate-600 mb-12">Nie musisz nic umieć. Wystarczy ciekawość.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {AUDIENCE.map((a) => (
              <div key={a.title} className="rounded-2xl border border-slate-200 p-8 flex gap-5 items-start">
                <CardImg id={a.cardId} className="w-14 shrink-0" />
                <div>
                  <h3 className="font-playfair text-xl text-slate-900 mb-2">{a.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Outcomes */}
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-4xl mx-auto px-6 py-20">
            <h2 className="font-playfair text-3xl text-slate-900 text-center mb-10">Czego się nauczysz</h2>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
              {OUTCOMES.map((o) => (
                <li key={o} className="flex gap-3 text-slate-700">
                  <span className="text-amber-500 mt-0.5">✦</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Program */}
        <section id="program" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-28">
          <h2 className="font-playfair text-3xl text-slate-900 text-center mb-12">Program</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {MODULES.map((m, i) => (
              <div key={m.title} className="rounded-2xl border border-slate-200 p-8 flex gap-6 hover:shadow-lg transition-shadow">
                <div className="shrink-0 text-center">
                  <CardImg id={m.cardId} className="w-16" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-1">Moduł {i + 1}</p>
                  <h3 className="font-playfair text-2xl text-slate-900 mb-4">{m.title}</h3>
                  <ul className="space-y-2 text-slate-600 text-sm">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-slate-400">—</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Format */}
        <section className="bg-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {FORMAT.map((f) => (
              <div key={f.label}>
                <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80 mb-2">{f.label}</p>
                <p className="font-playfair text-xl">{f.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-6 py-20">
          <h2 className="font-playfair text-3xl text-slate-900 text-center mb-10">Najczęstsze pytania</h2>
          <div className="space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-xl border border-slate-200 px-6 py-4 open:bg-slate-50">
                <summary className="cursor-pointer list-none flex justify-between items-center font-medium text-slate-900">
                  {f.q}
                  <span className="text-slate-400 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <p className="text-slate-600 mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Sign-up */}
        <section id="zapisy" className="max-w-6xl mx-auto px-6 pb-20 scroll-mt-28">
          <div className="rounded-3xl bg-gradient-to-br from-[#0b1026] via-indigo-950 to-[#0b1026] text-white p-10 lg:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(252,211,77,0.2),transparent_60%)]" />
            <div className="relative">
              <h2 className="font-playfair italic text-3xl lg:text-4xl mb-4">Zapisz się na listę</h2>
              <p className="text-slate-300 max-w-xl mx-auto mb-8">
                Terminy kolejnych edycji ogłaszamy najpierw osobom z listy. Napisz do nas — odpowiemy z datami, ceną i
                szczegółami.
              </p>
              <Link href="/kontakt" className="inline-block rounded-full bg-amber-300 text-slate-900 font-semibold px-10 py-3 hover:bg-amber-200 transition-colors">
                Napisz do nas
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
