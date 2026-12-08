import Link from 'next/link';
import { cardImageSrc, getCardById } from '@/lib/tarotDeck';

const AREAS = [
  {
    cardId: 6,
    title: 'Miłość i relacje',
    text: 'Gdy serce mówi jedno, a rozum drugie. Spojrzymy na Twoje uczucia, na drugą osobę i na to, co naprawdę dzieje się między Wami.',
    questions: ['Czy nasz związek przetrwa kryzys?', 'Co on naprawdę czuje?', 'Jak naprawić relację z bliską osobą?'],
    href: '/tarot/milosny',
    cta: 'Tarot miłosny',
  },
  {
    cardId: 66,
    title: 'Praca i finanse',
    text: 'Zmiana pracy, awans, własna firma. Karty pomogą zobaczyć, gdzie leżą Twoje mocne strony i co Cię blokuje.',
    questions: ['Czy to dobry moment na zmianę pracy?', 'Co pomoże mi rozwinąć firmę?', 'Czego nie widzę w swojej sytuacji?'],
    href: '/tarot/5-kart',
    cta: 'Rozkład 5 kart',
  },
  {
    cardId: 17,
    title: 'Spokój i równowaga',
    text: 'Kiedy wszystkiego jest za dużo. Zatrzymaj się na chwilę i zobacz, czego teraz najbardziej potrzebujesz.',
    questions: ['Jak odzyskać wewnętrzny spokój?', 'Na czym powinnam się teraz skupić?', 'Co zabiera mi energię?'],
    href: '/tarot/3-karty',
    cta: 'Rozkład 3 kart',
  },
  {
    cardId: 10,
    title: 'Ważne decyzje',
    text: 'Przeprowadzka, rozstanie, nowy początek. Przy dużych wyborach warto spojrzeć na sprawę z każdej strony.',
    questions: ['Jaką decyzję powinnam podjąć?', 'Dokąd zmierza moja sytuacja?', 'Co czeka mnie w tym roku?'],
    href: '/tarot/krzyz-celtycki',
    cta: 'Krzyż celtycki',
  },
];

const ServicesSection = () => (
  <section className="relative bg-[#faf7f2] py-20 lg:py-28 overflow-hidden">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[0.3em] text-amber-700 mb-4">W CZYM MOGĘ CI POMÓC</p>
        <h2 className="font-playfair text-3xl lg:text-4xl text-slate-900 mb-4">Z czym przychodzisz?</h2>
        <p className="text-slate-600 max-w-xl mx-auto">
          Każda sprawa potrzebuje innego rozkładu. Wybierz to, co jest Ci teraz najbliższe.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {AREAS.map((a) => {
          const card = getCardById(a.cardId)!;
          return (
            <Link
              key={a.title}
              href={a.href}
              className="group relative flex gap-6 rounded-2xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
            >
              <div className="shrink-0">
                <img
                  src={cardImageSrc(card)}
                  alt={card.namePL}
                  className="w-20 sm:w-24 rounded-md shadow-lg ring-1 ring-slate-900/5 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="font-playfair text-xl sm:text-2xl text-slate-900 mb-2">{a.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{a.text}</p>
                <ul className="space-y-1.5 mb-5">
                  {a.questions.map((q) => (
                    <li key={q} className="text-sm italic text-slate-500 pl-4 relative before:content-['✦'] before:absolute before:left-0 before:text-[9px] before:top-1 before:text-amber-500">
                      {q}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-slate-900">
                  {a.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <a href="#zamow" className="inline-block rounded-full bg-slate-900 text-white px-8 py-3 text-sm font-medium hover:bg-slate-700 transition-colors">
          Albo po prostu zadaj pytanie
        </a>
      </div>
    </div>
  </section>
);

export default ServicesSection;
