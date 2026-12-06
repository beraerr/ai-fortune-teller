import type { Metadata } from 'next';
import SpreadPage from '@/components/tarot/SpreadPage';

export const metadata: Metadata = {
  title: 'Rozkład Tarota z 5 kart (krzyż) | Wróżka Helena',
  description: 'Rozkład krzyża z 5 kart: sytuacja, przeszkoda, świadomość, nieświadomość i rada. Wylosuj karty online.',
};

export default function Page() {
  return (
    <SpreadPage
      content={{
        spreadId: 'five-cross',
        title: 'Rozkład Tarota z 5 kart',
        lead: 'Rozkład krzyża — pięć kart, które pokazują sytuację, przeszkodę, to, co wiesz, to, czego nie widzisz, oraz radę.',
        aboutTitle: 'Poznaj pełny obraz sytuacji',
        about: [
          'Rozkład 5 kart to głębsza analiza niż klasyczne trzy karty. Każda pozycja odpowiada na inne pytanie, a razem tworzą kompletny obraz sprawy.',
          'Szczególnie cenna jest para kart świadomości i nieświadomości — pokazuje różnicę między tym, co już rozumiesz, a tym, co działa w tle.',
        ],
        questions: [
          'Co tak naprawdę blokuje moje plany?',
          'Czego nie dostrzegam w swojej sytuacji?',
          'Jaką decyzję podjąć w sprawie zawodowej?',
          'Jak wyjść z impasu w związku?',
        ],
        benefits: [
          'Interpretację pięciu kart w ich pozycjach',
          'Wskazanie ukrytych wpływów i głównej przeszkody',
          'Konkretną radę wynikającą z ostatniej karty',
          'Wróżbę na ekranie i na e-mail',
        ],
      }}
    />
  );
}
