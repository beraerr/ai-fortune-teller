import type { Metadata } from 'next';
import SpreadPage from '@/components/tarot/SpreadPage';

export const metadata: Metadata = {
  title: 'Tarot roczny — 12 kart na 12 miesięcy | Wróżka Helena',
  description: 'Rozkład roczny: jedna karta na każdy z najbliższych dwunastu miesięcy. Wylosuj karty online.',
};

export default function Page() {
  return (
    <SpreadPage
      content={{
        spreadId: 'yearly',
        title: 'Tarot roczny',
        lead: 'Dwanaście kart — po jednej na każdy z najbliższych miesięcy. Zobacz, jaka energia będzie Ci towarzyszyć przez cały rok.',
        aboutTitle: 'Mapa nadchodzącego roku',
        about: [
          'Rozkład roczny to przegląd najbliższych dwunastu miesięcy. Każda karta opisuje dominującą energię danego okresu: czas działania, odpoczynku, zmian lub zbierania owoców.',
          'Dzięki temu łatwiej zaplanować ważne decyzje i przygotować się na trudniejsze momenty. Rozkład liczymy od bieżącego miesiąca.',
        ],
        questions: [
          'Kiedy jest dobry moment na zmianę pracy lub przeprowadzkę?',
          'Na które miesiące warto uważać?',
          'Kiedy mogę spodziewać się zmian w życiu uczuciowym?',
          'Jaki będzie dla mnie ten rok?',
        ],
        benefits: [
          'Interpretację każdego z 12 miesięcy',
          'Wskazanie najlepszych momentów na ważne decyzje',
          'Ogólne przesłanie całego roku',
          'Wróżbę na ekranie i na e-mail',
        ],
      }}
    />
  );
}
