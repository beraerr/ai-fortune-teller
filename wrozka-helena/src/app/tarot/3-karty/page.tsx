import type { Metadata } from 'next';
import SpreadPage from '@/components/tarot/SpreadPage';

export const metadata: Metadata = {
  title: 'Rozkład Tarota z 3 kart — przeszłość, teraźniejszość, przyszłość | Wróżka Helena',
  description: 'Wylosuj 3 karty Tarota online i poznaj ich znaczenie w odniesieniu do przeszłości, teraźniejszości i przyszłości.',
};

export default function Page() {
  return (
    <SpreadPage
      content={{
        spreadId: 'three-cards',
        title: 'Rozkład Tarota z 3 kart',
        lead: 'Wylosuj trzy karty i zobacz, jak przeszłość, teraźniejszość i przyszłość układają się wokół Twojego pytania.',
        aboutTitle: 'Spojrzenie w przeszłość, teraźniejszość i przyszłość',
        about: [
          'Rozkład 3 kart to najprostszy i jeden z najczęściej używanych układów Tarota. Sprawdza się, gdy potrzebujesz szybkiego wglądu w konkretną sprawę.',
          'Pierwsza karta pokazuje, co doprowadziło Cię do obecnego momentu, druga — jaka energia działa teraz, a trzecia — dokąd zmierza sytuacja, jeśli nic się nie zmieni.',
        ],
        questions: [
          'Co powinnam zrobić w tej konkretnej sytuacji?',
          'W jakim kierunku zmierza moje życie?',
          'Co czeka mnie w pracy w najbliższym czasie?',
          'Jak poprawić relację z bliską osobą?',
        ],
        benefits: [
          'Znaczenie każdej z trzech kart w jej pozycji',
          'Spójną interpretację całego rozkładu w odniesieniu do Twojego pytania',
          'Praktyczne wskazówki, od czego zacząć',
          'Wróżbę na ekranie i na e-mail',
        ],
      }}
    />
  );
}
