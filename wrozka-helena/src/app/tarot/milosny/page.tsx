import type { Metadata } from 'next';
import SpreadPage from '@/components/tarot/SpreadPage';

export const metadata: Metadata = {
  title: 'Tarot miłosny — rozkład partnerski | Wróżka Helena',
  description: 'Rozkład miłosny z 5 kart: Ty, partner, wasza więź, wyzwanie i przyszłość związku. Wylosuj karty online.',
};

export default function Page() {
  return (
    <SpreadPage
      content={{
        spreadId: 'love',
        title: 'Tarot miłosny',
        lead: 'Zrozum swoje emocje, poznaj perspektywę drugiej osoby i zobacz, dokąd zmierza Wasza relacja.',
        aboutTitle: 'Odkryj tajemnice serca',
        about: [
          'Miłość to jedna z najpiękniejszych, a zarazem najbardziej skomplikowanych sfer życia. Rozkład miłosny pomaga spojrzeć na relację z kilku stron jednocześnie.',
          'Karty pokazują Twoje uczucia, nastawienie partnera, istotę Waszej więzi, to, co stoi między Wami, oraz kierunek, w którym zmierza związek. Rozkład sprawdza się także wtedy, gdy dopiero szukasz miłości.',
        ],
        questions: [
          'Co czuje do mnie ta osoba?',
          'Czy nasz związek ma przyszłość?',
          'Co stoi na przeszkodzie naszemu szczęściu?',
          'Jak przyciągnąć do siebie właściwą osobę?',
        ],
        benefits: [
          'Interpretację pięciu kart opisujących relację',
          'Spojrzenie na sytuację z Twojej strony i strony partnera',
          'Wskazówki, jak wzmocnić więź lub otworzyć się na nową',
          'Wróżbę na ekranie i na e-mail',
        ],
      }}
    />
  );
}
