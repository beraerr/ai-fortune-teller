/**
 * Tarot spread definitions. Each position is placed on a CSS grid
 * (col/row are 1-based grid lines). `rotate` lays the card sideways
 * (used for the crossing card in the Celtic Cross).
 */

export type SpreadId = 'three-cards' | 'five-cross' | 'love' | 'celtic-cross' | 'yearly';

export interface SpreadPosition {
  label: string;
  description: string;
  col: number;
  row: number;
  rotate?: boolean;
}

export interface Spread {
  id: SpreadId;
  name: string;
  /** Package type used by checkout (see api/create-checkout). */
  packageType: string;
  pricePLN: number;
  /** Shown before shuffling: what to focus on. */
  shufflePrompt: string;
  cols: number;
  rows: number;
  positions: SpreadPosition[];
}

export const SPREADS: Record<SpreadId, Spread> = {
  'three-cards': {
    id: 'three-cards',
    name: 'Rozkład 3 kart',
    packageType: '3-cards',
    pricePLN: 50,
    shufflePrompt: 'Skup się na swoim pytaniu i potasuj karty',
    cols: 3,
    rows: 1,
    positions: [
      { label: 'Przeszłość', description: 'Co doprowadziło Cię do obecnej sytuacji', col: 1, row: 1 },
      { label: 'Teraźniejszość', description: 'Energia, która działa teraz', col: 2, row: 1 },
      { label: 'Przyszłość', description: 'Dokąd zmierza sprawa', col: 3, row: 1 },
    ],
  },
  'five-cross': {
    id: 'five-cross',
    name: 'Rozkład 5 kart (krzyż)',
    packageType: '5-cards',
    pricePLN: 80,
    shufflePrompt: 'Pomyśl o sytuacji, która nie daje Ci spokoju, i potasuj karty',
    cols: 3,
    rows: 3,
    positions: [
      { label: 'Sytuacja', description: 'Obecny stan rzeczy', col: 2, row: 1 },
      { label: 'Przeszkoda', description: 'Co blokuje lub utrudnia', col: 1, row: 2 },
      { label: 'Świadomość', description: 'Co już wiesz o sytuacji', col: 2, row: 2 },
      { label: 'Nieświadomość', description: 'Ukryte wpływy, których nie widzisz', col: 3, row: 2 },
      { label: 'Rada', description: 'Zalecane działanie', col: 2, row: 3 },
    ],
  },
  love: {
    id: 'love',
    name: 'Tarot miłosny',
    packageType: 'love-tarot',
    pricePLN: 90,
    shufflePrompt: 'Pomyśl o osobie, którą kochasz — albo o miłości, na którą czekasz — i potasuj karty',
    cols: 3,
    rows: 3,
    positions: [
      { label: 'Ty', description: 'Twoje uczucia i nastawienie', col: 1, row: 2 },
      { label: 'Partner', description: 'Uczucia i intencje drugiej osoby', col: 3, row: 2 },
      { label: 'Wasza więź', description: 'Istota relacji', col: 2, row: 2 },
      { label: 'Wyzwanie', description: 'Co stoi między Wami', col: 2, row: 1 },
      { label: 'Przyszłość', description: 'Kierunek, w którym zmierza związek', col: 2, row: 3 },
    ],
  },
  'celtic-cross': {
    id: 'celtic-cross',
    name: 'Krzyż celtycki',
    packageType: 'celtic-cross',
    pricePLN: 200,
    shufflePrompt: 'Przywołaj w myślach sprawę, która jest dla Ciebie najważniejsza, i potasuj karty',
    cols: 5,
    rows: 4,
    positions: [
      { label: 'Sytuacja', description: 'Sedno sprawy', col: 2, row: 2 },
      { label: 'Wyzwanie', description: 'Co krzyżuje Twoje plany', col: 2, row: 2, rotate: true },
      { label: 'Fundament', description: 'Korzenie sytuacji', col: 2, row: 3 },
      { label: 'Przeszłość', description: 'Co właśnie mija', col: 1, row: 2 },
      { label: 'Cel', description: 'Twoje świadome dążenia', col: 2, row: 1 },
      { label: 'Najbliższa przyszłość', description: 'Co nadchodzi', col: 3, row: 2 },
      { label: 'Ty', description: 'Twoja postawa', col: 5, row: 4 },
      { label: 'Otoczenie', description: 'Wpływ innych ludzi', col: 5, row: 3 },
      { label: 'Nadzieje i obawy', description: 'Czego pragniesz i czego się boisz', col: 5, row: 2 },
      { label: 'Wynik', description: 'Najbardziej prawdopodobny rezultat', col: 5, row: 1 },
    ],
  },
  yearly: {
    id: 'yearly',
    name: 'Tarot roczny',
    packageType: 'yearly',
    pricePLN: 240,
    shufflePrompt: 'Pomyśl o nadchodzącym roku i o tym, czego pragniesz, i potasuj karty',
    cols: 4,
    rows: 3,
    positions: Array.from({ length: 12 }, (_, i) => ({
      label: `${i + 1}. miesiąc`,
      description: i === 0 ? 'Najbliższe tygodnie' : `Energia ${i + 1}. miesiąca od dziś`,
      col: (i % 4) + 1,
      row: Math.floor(i / 4) + 1,
    })),
  },
};
