/**
 * Full 78-card Rider–Waite–Smith tarot deck (Polish + English names).
 * IDs: 0–21 Major Arcana, 22–35 Wands, 36–49 Cups, 50–63 Swords, 64–77 Pentacles.
 */

export type Suit = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export interface TarotCard {
  id: number;
  namePL: string;
  nameEN: string;
  suit: Suit;
  /** 0–21 for Major Arcana, 1–14 for minor (11 Page, 12 Knight, 13 Queen, 14 King). */
  number: number;
  meaningUpright: string;
  meaningReversed: string;
}

/** A card as drawn in a spread. */
export interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
}

type Meaning = [upright: string, reversed: string];

const MAJOR: [nameEN: string, namePL: string, ...Meaning][] = [
  ['The Fool', 'Błazen', 'Nowy początek, spontaniczność, odwaga, by zaufać drodze', 'Lekkomyślność, nieprzemyślane ryzyko, strach przed krokiem w nieznane'],
  ['The Magician', 'Mag', 'Siła woli, umiejętności, wszystko, czego potrzebujesz, masz już w rękach', 'Manipulacja, rozproszenie, niewykorzystany potencjał'],
  ['The High Priestess', 'Wysoka Kapłanka', 'Intuicja, wewnętrzna mądrość, ukryta wiedza', 'Ignorowanie intuicji, sekrety, odcięcie od siebie'],
  ['The Empress', 'Cesarzowa', 'Obfitość, troska, kobiecość, rozkwit', 'Zależność, zaniedbanie siebie, blokada twórcza'],
  ['The Emperor', 'Cesarz', 'Struktura, autorytet, stabilność, odpowiedzialność', 'Sztywność, nadmierna kontrola, nadużycie władzy'],
  ['The Hierophant', 'Hierofant', 'Tradycja, nauka, wartości, mentor', 'Bunt przeciw schematom, własna droga, dogmatyzm'],
  ['The Lovers', 'Kochankowie', 'Miłość, harmonia, ważny wybór zgodny z sercem', 'Niezgoda, rozdźwięk wartości, trudny wybór'],
  ['The Chariot', 'Rydwan', 'Determinacja, zwycięstwo, kontrola nad kierunkiem', 'Brak kierunku, rozproszenie sił, przeszkody'],
  ['Strength', 'Siła', 'Wewnętrzna siła, odwaga, cierpliwość, łagodność', 'Zwątpienie w siebie, słabość, utrata panowania'],
  ['The Hermit', 'Pustelnik', 'Refleksja, samotność z wyboru, poszukiwanie prawdy', 'Izolacja, wycofanie, unikanie ludzi'],
  ['Wheel of Fortune', 'Koło Fortuny', 'Zmiana losu, cykle, szczęśliwy zwrot', 'Pech, opór wobec zmian, powtarzające się schematy'],
  ['Justice', 'Sprawiedliwość', 'Prawda, uczciwość, przyczyna i skutek', 'Niesprawiedliwość, unikanie odpowiedzialności'],
  ['The Hanged Man', 'Wisielec', 'Zawieszenie, nowa perspektywa, świadome odpuszczenie', 'Stagnacja, opór, niepotrzebne poświęcenie'],
  ['Death', 'Śmierć', 'Koniec etapu, transformacja, miejsce na nowe', 'Opór przed zmianą, trzymanie się przeszłości'],
  ['Temperance', 'Umiarkowanie', 'Równowaga, cierpliwość, złoty środek', 'Brak równowagi, przesada, pośpiech'],
  ['The Devil', 'Diabeł', 'Pokusa, przywiązanie, toksyczne więzi', 'Uwolnienie się, odzyskanie kontroli'],
  ['The Tower', 'Wieża', 'Nagła zmiana, przebudzenie, upadek złudzeń', 'Odkładanie nieuniknionego, lęk przed zmianą'],
  ['The Star', 'Gwiazda', 'Nadzieja, odnowa, inspiracja, spokój', 'Zniechęcenie, utrata wiary, brak motywacji'],
  ['The Moon', 'Księżyc', 'Iluzja, lęki, podświadomość, niejasność', 'Rozwianie wątpliwości, prawda wychodzi na jaw'],
  ['The Sun', 'Słońce', 'Radość, sukces, witalność, jasność', 'Chwilowe przygaszenie, zbyt wysokie oczekiwania'],
  ['Judgement', 'Sąd Ostateczny', 'Przebudzenie, rozliczenie, nowe powołanie', 'Wątpliwości wobec siebie, unikanie lekcji'],
  ['The World', 'Świat', 'Spełnienie, domknięcie cyklu, integracja', 'Niedokończone sprawy, brak domknięcia'],
];

const RANKS_PL = ['As', 'Dwójka', 'Trójka', 'Czwórka', 'Piątka', 'Szóstka', 'Siódemka', 'Ósemka', 'Dziewiątka', 'Dziesiątka', 'Paź', 'Rycerz', 'Królowa', 'Król'];
const RANKS_EN = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'];

const SUITS: { suit: Exclude<Suit, 'major'>; pl: string; en: string; meanings: Meaning[] }[] = [
  {
    suit: 'wands', pl: 'Buław', en: 'Wands',
    meanings: [
      ['Inspiracja, nowy projekt, iskra twórcza', 'Opóźnienia, brak zapału, zmarnowana szansa'],
      ['Planowanie przyszłości, decyzja o kierunku', 'Strach przed nieznanym, brak planu'],
      ['Ekspansja, wizja, pierwsze efekty', 'Przeszkody w rozwoju, rozczarowanie wynikami'],
      ['Świętowanie, stabilny dom, harmonia', 'Niestabilność, napięcia w domu'],
      ['Rywalizacja, konflikt, ścieranie się racji', 'Unikanie konfliktu, porozumienie'],
      ['Sukces, uznanie, publiczne zwycięstwo', 'Pycha, brak uznania, upadek'],
      ['Obrona swojego stanowiska, wytrwałość', 'Przytłoczenie, rezygnacja'],
      ['Szybki rozwój, wiadomości, ruch', 'Opóźnienia, frustracja, pośpiech'],
      ['Odporność, ostatnia prosta, czujność', 'Wyczerpanie, paranoja, upór'],
      ['Ciężar odpowiedzialności, przeciążenie', 'Zrzucenie ciężaru, delegowanie'],
      ['Entuzjazm, odkrywanie, dobre wieści', 'Niecierpliwość, brak kierunku'],
      ['Działanie, przygoda, energia', 'Porywczość, brak wytrwałości'],
      ['Pewność siebie, ciepło, determinacja', 'Zazdrość, niepewność, wypalenie'],
      ['Wizjoner, przywództwo, odwaga', 'Despotyzm, impulsywność'],
    ],
  },
  {
    suit: 'cups', pl: 'Kielichów', en: 'Cups',
    meanings: [
      ['Nowa miłość, otwarcie serca, emocjonalny początek', 'Zablokowane uczucia, pustka emocjonalna'],
      ['Partnerstwo, wzajemność, połączenie', 'Rozdźwięk, brak równowagi w relacji'],
      ['Przyjaźń, świętowanie, wspólnota', 'Plotki, nadmiar, oddalenie od bliskich'],
      ['Apatia, kontemplacja, przeoczone okazje', 'Przebudzenie, nowa motywacja'],
      ['Żal, strata, skupienie na tym, co minęło', 'Akceptacja, powrót nadziei'],
      ['Wspomnienia, nostalgia, niewinność', 'Życie przeszłością, nierealne oczekiwania'],
      ['Złudzenia, wiele możliwości, marzenia', 'Jasność, konkretny wybór'],
      ['Odejście, szukanie głębszego sensu', 'Strach przed odejściem, dryfowanie'],
      ['Spełnienie życzeń, zadowolenie', 'Niedosyt, materializm'],
      ['Szczęście rodzinne, harmonia, spełnienie', 'Nieporozumienia w rodzinie, rozbite ideały'],
      ['Wiadomość uczuciowa, wrażliwość, intuicja', 'Niedojrzałość emocjonalna, rozczarowanie'],
      ['Romantyczna propozycja, urok, idealizm', 'Huśtawka nastrojów, nierealne obietnice'],
      ['Empatia, troska, intuicja', 'Nadwrażliwość, zależność emocjonalna'],
      ['Dojrzałość emocjonalna, spokój, mądrość', 'Manipulacja emocjami, chłód'],
    ],
  },
  {
    suit: 'swords', pl: 'Mieczy', en: 'Swords',
    meanings: [
      ['Jasność umysłu, prawda, przełom', 'Zamęt, błędna ocena'],
      ['Impas, trudna decyzja, wyparcie', 'Nadmiar informacji, decyzja odkładana'],
      ['Ból serca, rozczarowanie, smutek', 'Gojenie ran, wybaczenie'],
      ['Odpoczynek, regeneracja, wycofanie', 'Niepokój, wypalenie, powrót do działania'],
      ['Konflikt, wygrana kosztem innych', 'Pojednanie, zakończenie sporu'],
      ['Przejście, zostawienie trudności za sobą', 'Opór przed zmianą, niedokończone sprawy'],
      ['Spryt, strategia, ukryte działania', 'Ujawnienie prawdy, wyrzuty sumienia'],
      ['Ograniczenie, poczucie uwięzienia', 'Uwolnienie, nowe spojrzenie'],
      ['Lęk, zamartwianie się, bezsenność', 'Wyjście z kryzysu, nadzieja'],
      ['Bolesne zakończenie, dno', 'Odrodzenie, najgorsze już za Tobą'],
      ['Ciekawość, czujność, nowe idee', 'Plotki, pochopne słowa'],
      ['Szybkie działanie, ambicja, bezpośredniość', 'Brak planu, impulsywność'],
      ['Niezależność, jasny osąd, szczerość', 'Surowość, zgorzknienie'],
      ['Autorytet intelektualny, prawda, sprawiedliwość', 'Manipulacja, nadużycie władzy'],
    ],
  },
  {
    suit: 'pentacles', pl: 'Monet', en: 'Pentacles',
    meanings: [
      ['Nowa szansa finansowa, dobrobyt', 'Stracona okazja, złe planowanie'],
      ['Żonglowanie obowiązkami, elastyczność', 'Przeciążenie, chaos w finansach'],
      ['Współpraca, rzemiosło, docenienie pracy', 'Brak współpracy, niska jakość'],
      ['Oszczędność, bezpieczeństwo, kontrola', 'Chciwość, kurczowe trzymanie się'],
      ['Trudności materialne, poczucie wykluczenia', 'Poprawa sytuacji, pomoc z zewnątrz'],
      ['Hojność, dzielenie się, wsparcie', 'Długi, nierówna wymiana'],
      ['Cierpliwość, długoterminowa inwestycja', 'Niecierpliwość, słabe efekty'],
      ['Pracowitość, rozwój umiejętności', 'Perfekcjonizm, brak zaangażowania'],
      ['Niezależność, komfort, owoce pracy', 'Nadmierna praca, zależność finansowa'],
      ['Dziedzictwo, stabilność rodziny, bogactwo', 'Konflikty o pieniądze, niestabilność'],
      ['Nauka, nowe możliwości, ambicja', 'Brak postępów, odkładanie'],
      ['Sumienność, rutyna, wytrwałość', 'Stagnacja, nuda, lenistwo'],
      ['Praktyczna troska, dostatek, bezpieczeństwo domu', 'Zaniedbanie siebie, zależność'],
      ['Sukces materialny, przedsiębiorczość, stabilność', 'Chciwość, materializm'],
    ],
  },
];

function buildDeck(): TarotCard[] {
  const deck: TarotCard[] = MAJOR.map(([nameEN, namePL, up, rev], i) => ({
    id: i,
    nameEN,
    namePL,
    suit: 'major',
    number: i,
    meaningUpright: up,
    meaningReversed: rev,
  }));

  for (const s of SUITS) {
    s.meanings.forEach(([up, rev], r) => {
      deck.push({
        id: deck.length,
        nameEN: `${RANKS_EN[r]} of ${s.en}`,
        namePL: `${RANKS_PL[r]} ${s.pl}`,
        suit: s.suit,
        number: r + 1,
        meaningUpright: up,
        meaningReversed: rev,
      });
    });
  }
  return deck;
}

export const tarotDeck: TarotCard[] = buildDeck();

export const getCardById = (id: number): TarotCard | undefined => tarotDeck[id];

export const getCardsByIds = (ids: number[]): TarotCard[] =>
  ids.map(getCardById).filter((c): c is TarotCard => Boolean(c));

/** Cryptographically random integer in [0, max). */
function randomInt(max: number): number {
  const buf = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buf);
  return buf[0] % max;
}

/** Fisher–Yates shuffle with a random orientation per card. */
export function shuffleDeck(reversedChance = 0.3): DrawnCard[] {
  const cards = [...tarotDeck];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards.map((card) => ({ card, reversed: randomInt(1000) < reversedChance * 1000 }));
}

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

export const SUIT_SYMBOL: Record<Suit, string> = {
  major: '✶',
  wands: '♣',
  cups: '♥',
  swords: '♠',
  pentacles: '♦',
};

/** Short label shown in the card's top corner. */
export function cardIndexLabel(card: TarotCard): string {
  if (card.suit === 'major') return ROMAN[card.number];
  if (card.number === 1) return 'A';
  if (card.number <= 10) return String(card.number);
  return ['P', 'R', 'Q', 'K'][card.number - 11];
}
