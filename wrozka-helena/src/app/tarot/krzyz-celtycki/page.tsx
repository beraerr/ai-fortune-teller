import type { Metadata } from 'next';
import SpreadPage from '@/components/tarot/SpreadPage';

export const metadata: Metadata = {
  title: 'Krzyż celtycki — rozkład Tarota z 10 kart | Wróżka Helena',
  description: 'Najbardziej szczegółowy rozkład Tarota: 10 kart opisujących sytuację, przeszłość, przyszłość, otoczenie i wynik.',
};

export default function Page() {
  return (
    <SpreadPage
      content={{
        spreadId: 'celtic-cross',
        title: 'Krzyż celtycki',
        lead: 'Najbardziej szczegółowy klasyczny rozkład Tarota — dziesięć kart, które analizują sprawę z każdej strony.',
        aboutTitle: 'Dogłębna analiza Twojej sytuacji',
        about: [
          'Krzyż celtycki składa się z dwóch części. Krzyż (sześć kart) opisuje samą sytuację: jej sedno, to, co ją krzyżuje, korzenie, przeszłość, cel i najbliższą przyszłość.',
          'Laska (cztery karty po prawej) pokazuje Ciebie, Twoje otoczenie, nadzieje i obawy oraz najbardziej prawdopodobny wynik. To rozkład na ważne, złożone pytania.',
        ],
        questions: [
          'Jak potoczy się sprawa, która zajmuje mi głowę od miesięcy?',
          'Czy to dobry moment na dużą życiową zmianę?',
          'Jak inni ludzie wpływają na moją sytuację?',
          'Czego naprawdę się obawiam — i czy słusznie?',
        ],
        benefits: [
          'Interpretację wszystkich 10 kart w ich pozycjach',
          'Analizę wpływu otoczenia, nadziei i obaw',
          'Najbardziej szczegółową odpowiedź spośród naszych rozkładów',
          'Wróżbę na ekranie i na e-mail',
        ],
      }}
    />
  );
}
