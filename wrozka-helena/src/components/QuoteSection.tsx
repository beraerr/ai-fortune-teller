'use client';

import { useEffect, useState } from 'react';

const QUOTES = [
  'W gąszczu codzienności odnajdź cichą przystań w swoim sercu. Wsłuchaj się w intuicję, a odkryjesz klucz do swojego przeznaczenia.',
  'Nie każda zamknięta brama jest przeszkodą — czasem chroni Cię przed drogą, która nie była Twoja.',
  'To, czego szukasz na zewnątrz, często czeka cierpliwie w Tobie.',
  'Mały krok zrobiony dziś znaczy więcej niż wielki plan odkładany na jutro.',
  'Pozwól odejść temu, co już spełniło swoją rolę. Zrobisz miejsce na to, co ma nadejść.',
  'Księżyc nie świeci cały czas w pełni, a jednak zawsze wraca. Daj sobie czas.',
  'Twoja intuicja mówi cicho — dlatego warto czasem zamilknąć i jej posłuchać.',
];

/** "Quote of the day": changes daily, date rendered in the visitor's locale/time. */
const QuoteSection = () => {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  const dayIndex = today ? Math.floor(today.getTime() / 86_400_000) % QUOTES.length : 0;

  return (
    <section className="bg-black text-white section-padding">
      <div className="container-max">
        <div className="text-center max-w-4xl mx-auto">
          <blockquote className="font-playfair text-2xl lg:text-3xl italic text-white leading-relaxed mb-8 min-h-[6rem]">
            „{QUOTES[dayIndex]}”
          </blockquote>
          <p className="text-gray-300 font-medium">Myśl dnia</p>
          <p className="text-gray-400 text-sm h-5">
            {today?.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
