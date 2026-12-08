import { ARCHIVE_POSTS } from './blogArchive';

/**
 * Blog articles. Covers use the public-domain Rider–Waite–Smith scans (card IDs from tarotDeck.ts).
 * `date` is the real publication date (ISO).
 */
export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  /** Optional card shown beside the section. */
  cardId?: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  coverCardId: number;
  sections: BlogSection[];
}

const RECENT_POSTS: BlogPost[] = [
  {
    slug: 'pamela-colman-smith-kobieta-ktora-narysowala-tarota',
    title: 'Pamela Colman Smith — kobieta, która narysowała Tarota',
    excerpt:
      'Karty, które dziś zna cały świat, narysowała w kilka miesięcy artystka, o której przez dziesięciolecia nikt nie pamiętał. Oto jej historia.',
    category: 'Historia Tarota',
    date: '2026-12-01',
    coverCardId: 17,
    sections: [
      {
        paragraphs: [
          'Gdy rozkładasz karty na naszej stronie, patrzysz na rysunki sprzed ponad stu lat. Błazen na skraju urwiska, kobieta wylewająca wodę pod gwiazdami, mężczyzna przebity dziesięcioma mieczami pod świtającym niebem — te obrazy stały się wspólnym językiem tarocistów na całym świecie. Mało kto jednak wie, kto je narysował.',
          'Talia nazywana jest zwykle talią Ridera–Waite’a: od wydawcy, londyńskiej firmy William Rider & Son, i od Arthura Edwarda Waite’a, mistyka, który ją zaprojektował. Imię osoby, która nadała kartom ich twarze, przez dziesięciolecia pomijano. Nazywała się Pamela Colman Smith.',
        ],
      },
      {
        heading: 'Artystka z dwóch światów',
        paragraphs: [
          'Pamela urodziła się w 1878 roku w Londynie, w rodzinie Amerykanów. Dzieciństwo spędziła między Anglią, Nowym Jorkiem i Jamajką, gdzie słuchała ludowych opowieści, które później sama opowiadała na scenie. Studiowała sztukę w Pratt Institute w Brooklynie, ilustrowała książki, projektowała dekoracje teatralne i wydawała własne czasopismo.',
          'Przyjaciele nazywali ją „Pixie”. Była barwną postacią londyńskiej bohemy: znała Brama Stokera i Williama Butlera Yeatsa, a przez Yeatsa trafiła do Hermetycznego Zakonu Złotego Brzasku — stowarzyszenia, które badało symbolikę, kabałę i Tarota. Tam poznała Waite’a.',
        ],
      },
      {
        heading: 'Siedemdziesiąt osiem obrazów',
        paragraphs: [
          'W 1909 roku Waite zlecił jej narysowanie całej talii. Pracowała szybko — według przekazów zajęło jej to około pół roku. Waite szczegółowo opisał karty Wielkich Arkanów, ale przy pozostałych pięćdziesięciu sześciu kartach Pamela miała wolną rękę.',
          'To właśnie tam dokonała czegoś przełomowego. W starszych taliach, takich jak Tarot marsylski, karty liczbowe przedstawiały jedynie odpowiednią liczbę symboli: pięć kielichów, siedem mieczy. Pamela narysowała na każdej z nich scenę z życia — człowieka, który opłakuje przewrócone kielichy, kogoś, kto skrada się z obozu z mieczami, rolnika patrzącego na swój krzew monet. Dzięki temu karty zaczęły opowiadać historie, a ich znaczenie można było odczytać z samego obrazu.',
          'Za swoją pracę dostała jednorazowe, skromne wynagrodzenie. Nie otrzymywała tantiem, choć talia przez kolejne sto lat sprzedawała się w milionach egzemplarzy.',
        ],
        cardId: 40,
      },
      {
        heading: 'Zapomnienie',
        paragraphs: [
          'Ostatnie lata życia Pamela spędziła w Kornwalii. Zmarła w 1951 roku w biedzie, a jej rzeczy sprzedano, by spłacić długi. Nie zachował się nawet oznaczony grób.',
          'Na każdej karcie zostawiła jednak swój znak — maleńki monogram, który do dziś można odnaleźć w rogu wielu obrazów. Dopiero w ostatnich dekadach historycy i tarociści zaczęli przywracać jej nazwisko. Coraz częściej mówi się dziś o talii Ridera–Waite’a–Smith albo po prostu Smith–Waite.',
        ],
      },
      {
        heading: 'Dlaczego o tym piszemy',
        paragraphs: [
          'Na naszej stronie używamy oryginalnych skanów z 1909 roku, które dziś należą do domeny publicznej. Gdy następnym razem odkryjesz kartę, przyjrzyj się szczegółom: wyrazom twarzy, kolorom nieba, drobnym przedmiotom w tle. Każdy z nich ktoś kiedyś starannie narysował — kobieta, której imię zasługuje na to, by je pamiętać.',
        ],
      },
    ],
  },
  {
    slug: 'karty-odwrocone-w-tarocie',
    title: 'Karty odwrócone: dlaczego to nie zawsze zła wróżba',
    excerpt:
      'Karta, która wypada „do góry nogami”, budzi niepokój. Niepotrzebnie. Wyjaśniamy, jak naprawdę czytać karty odwrócone.',
    category: 'Nauka Tarota',
    date: '2026-02-10',
    coverCardId: 59,
    sections: [
      {
        paragraphs: [
          'Wielu osobom serce staje, gdy w rozkładzie pojawia się karta odwrócona. Skoro obraz jest do góry nogami, to pewnie coś idzie źle? W praktyce jest odwrotnie, niż się wydaje: karty odwrócone często przynoszą najciekawsze, a czasem najbardziej pocieszające przesłania.',
        ],
      },
      {
        heading: 'Co oznacza odwrócenie',
        paragraphs: [
          'Odwrócona karta nie jest „złą” wersją karty prostej. Najczęściej oznacza, że energia karty jest zablokowana, osłabiona, skierowana do wewnątrz albo dopiero się rozwija. Tarociści czytają odwrócenie na kilka sposobów, a dobór zależy od pozycji w rozkładzie i od pozostałych kart.',
          'Blokada — coś, co powinno płynąć, zostało zatrzymane. Odwrócona Ósemka Buław może mówić o opóźnieniu wiadomości lub planów. Proces wewnętrzny — zmiana dzieje się w Tobie, zanim stanie się widoczna na zewnątrz. Odwrócony Pustelnik to czasem nie samotność, lecz cicha refleksja, której potrzebujesz. Nadmiar lub niedobór — cecha karty jest przesadzona albo jej brakuje. Odwrócona Siła może oznaczać zwątpienie w siebie, ale też próbę zapanowania nad wszystkim siłą.',
        ],
      },
      {
        heading: 'Kiedy odwrócenie jest dobrą wiadomością',
        paragraphs: [
          'Niektóre karty w pozycji prostej opisują trudne momenty. Ich odwrócenie oznacza często, że najgorsze mija. Dziesiątka Mieczy prosta to dno i bolesne zakończenie — odwrócona mówi o powolnym podnoszeniu się i o tym, że gorzej już nie będzie. Odwrócony Diabeł to uwolnienie się z toksycznego przywiązania. Odwrócona Dziewiątka Mieczy to koniec bezsennych nocy i pierwsze promienie nadziei.',
          'Dlatego nigdy nie warto oceniać rozkładu po tym, ile kart wypadło odwróconych. Liczy się historia, którą układają razem.',
        ],
        cardId: 15,
      },
      {
        heading: 'Jak to wygląda u nas',
        paragraphs: [
          'Na naszej stronie każda karta ma uczciwą szansę wypaść odwrócona — talia jest tasowana na nowo przy każdym rozkładzie, a orientację każdej karty losuje generator kryptograficzny. Około co trzecia karta pojawia się do góry nogami, podobnie jak przy ręcznym tasowaniu prawdziwej talii.',
          'Interpretacja zawsze bierze pod uwagę orientację karty i jej pozycję w rozkładzie. Jeśli więc zobaczysz odwróconą kartę, nie przewijaj w panice — przeczytaj, co ma Ci do powiedzenia.',
        ],
      },
    ],
  },
  {
    slug: 'podroz-blazna-wielkie-arkana',
    title: 'Podróż Błazna: 22 karty Wielkich Arkanów jako opowieść o życiu',
    excerpt:
      'Wielkie Arkana to nie przypadkowy zbiór symboli, lecz opowieść o drodze, którą przechodzi każdy z nas. Prześledźmy ją od Błazna do Świata.',
    category: 'Nauka Tarota',
    date: '2026-05-04',
    coverCardId: 0,
    sections: [
      {
        paragraphs: [
          'Talia Tarota składa się z 78 kart. 56 z nich to Małe Arkana — cztery kolory opisujące codzienność: uczucia, pracę, myśli i sprawy materialne. Pozostałe 22 to Wielkie Arkana, karty wielkich lekcji i przełomów. Gdy któraś z nich pojawia się w rozkładzie, sprawa zwykle sięga głębiej niż codzienne wydarzenia.',
          'Tarociści od dawna czytają Wielkie Arkana jako jedną opowieść — podróż Błazna, karty zerowej, która wyrusza w świat i przechodzi przez kolejne etapy dojrzewania. Najwygodniej podzielić ją na trzy części po siedem kart.',
        ],
      },
      {
        heading: 'Pierwsza część: nauka świata (I–VII)',
        paragraphs: [
          'Błazen staje na skraju urwiska z tobołkiem i białą różą — gotów na wszystko, bo jeszcze niczego nie wie. Najpierw spotyka Maga, który pokazuje mu, że ma w rękach wszystkie narzędzia: wolę, uczucia, umysł i ciało. Wysoka Kapłanka uczy go słuchać intuicji, Cesarzowa — przyjmować obfitość i troskę, a Cesarz — szanować porządek i odpowiedzialność.',
          'Hierofant wprowadza go w tradycję i wartości, które przekazują inni. Kochankowie stawiają przed pierwszym prawdziwym wyborem — takim, którego nie da się dokonać za kogoś. Rydwan zamyka tę część: Błazen wie już, czego chce, i rusza naprzód z determinacją.',
        ],
      },
      {
        heading: 'Druga część: próba charakteru (VIII–XIV)',
        paragraphs: [
          'Sukces zewnętrzny okazuje się niewystarczający. Siła uczy, że prawdziwa moc jest łagodna — kobieta nie walczy z lwem, lecz go uspokaja. Pustelnik odchodzi od ludzi, by w ciszy odnaleźć własne światło. Koło Fortuny przypomina, że życie płynie cyklami, na które nie mamy pełnego wpływu, a Sprawiedliwość — że każda decyzja ma swoje konsekwencje.',
          'Wisielec to moment zatrzymania: czasem trzeba zawisnąć głową w dół, by zobaczyć świat inaczej. Śmierć, karta budząca najwięcej lęku, nie oznacza końca życia, lecz koniec etapu — na jej horyzoncie zawsze wschodzi słońce. Umiarkowanie domyka tę część: po przemianie przychodzi czas równowagi i cierpliwego łączenia przeciwieństw.',
        ],
        cardId: 13,
      },
      {
        heading: 'Trzecia część: przebudzenie (XV–XXI)',
        paragraphs: [
          'Diabeł pokazuje łańcuchy, którymi sami się wiążemy — nałogi, lęki, toksyczne relacje. Warto zauważyć, że łańcuchy na karcie są luźne: można je zdjąć. Wieża burzy wszystko, co zbudowano na fałszywych fundamentach. To bolesne, ale wyzwalające.',
          'Po burzy przychodzi Gwiazda — nadzieja, odnowa i spokój. Księżyc prowadzi przez strefę lęków i iluzji, w której nic nie jest pewne. Słońce przynosi radość i jasność, a Sąd Ostateczny — przebudzenie i nowe powołanie. Na końcu czeka Świat: spełnienie, domknięcie cyklu, poczucie całości. I nowy początek, bo po Świecie Błazen znów może wyruszyć w drogę.',
        ],
      },
      {
        heading: 'Co to oznacza w Twoim rozkładzie',
        paragraphs: [
          'Gdy w rozkładzie pojawia się karta Wielkich Arkanów, warto zapytać: na jakim etapie tej podróży jestem? Wieża w pozycji teraźniejszości nie jest wyrokiem, tylko informacją, że jesteś w momencie przebudowy. Gwiazda w przyszłości obiecuje, że po niej przyjdzie ukojenie. Opowieść Błazna przypomina, że każdy etap jest potrzebny — i żaden nie trwa wiecznie.',
        ],
      },
    ],
  },
  {
    slug: 'tarot-w-milosci-co-mowia-karty',
    title: 'Tarot w miłości: co naprawdę mówią karty o Twoim związku',
    excerpt:
      'Kochankowie to nie zawsze romans, a Wieża to nie zawsze rozstanie. Przewodnik po najważniejszych kartach w pytaniach o uczucia.',
    category: 'Miłość',
    date: '2026-08-18',
    coverCardId: 6,
    sections: [
      {
        paragraphs: [
          'Pytania o miłość to najczęstsze pytania zadawane Tarotowi. To zrozumiałe — uczucia są tym, co najbardziej nas porusza i czego najtrudniej jest być pewnym. Właśnie dlatego warto wiedzieć, jak karty mówią o związkach, bo ich język bywa zaskakujący.',
        ],
      },
      {
        heading: 'Kochankowie: wybór, nie tylko romans',
        paragraphs: [
          'Wydawałoby się, że karta Kochanków to najlepsza możliwa odpowiedź na pytanie o miłość. Często tak jest, ale jej głębsze znaczenie dotyczy wyboru i zgodności wartości. Para stoi pod skrzydłami anioła, lecz za kobietą rośnie drzewo z wężem. Kochankowie pytają: czy wybierasz to, co naprawdę zgodne z Tobą? Czy Wasze wartości idą w tym samym kierunku?',
          'Odwróceni Kochankowie nie oznaczają końca związku. Mówią raczej o rozdźwięku — o tym, że partnerzy chcą od życia czegoś innego i warto o tym szczerze porozmawiać.',
        ],
        cardId: 6,
      },
      {
        heading: 'Karty, które cieszą',
        paragraphs: [
          'Dwójka Kielichów to wzajemność: dwie osoby wymieniają się kielichami jak równi sobie. Dziesiątka Kielichów to szczęście rodzinne i spełnienie pod tęczą. As Kielichów otwiera serce na nowe uczucie, a Gwiazda przynosi ukojenie po trudnym okresie i nadzieję na przyszłość.',
        ],
      },
      {
        heading: 'Karty, które niepokoją — i co naprawdę znaczą',
        paragraphs: [
          'Trójka Mieczy, serce przebite trzema ostrzami, mówi o bólu i rozczarowaniu. Nie przepowiada jednak rozstania — opisuje rany, które już istnieją i wymagają uwagi. Wieża w rozkładzie miłosnym oznacza gwałtowną zmianę: czasem rozpad, ale często po prostu prawdę, która wychodzi na jaw i pozwala zbudować relację na nowo.',
          'Piątka Kielichów pokazuje kogoś, kto opłakuje trzy przewrócone kielichy i nie zauważa dwóch, które wciąż stoją za nim. W miłości to częsta lekcja: skupiamy się na stracie, nie widząc tego, co wciąż mamy.',
        ],
        cardId: 52,
      },
      {
        heading: 'Jak pytać o miłość',
        paragraphs: [
          'Pytanie „Czy on wróci?” stawia Cię w roli osoby, która tylko czeka. Karty odpowiadają najpełniej na pytania, które zostawiają Ci przestrzeń do działania: „Co mogę zrobić, żeby nasza relacja się poprawiła?”, „Czego nie widzę w tej sytuacji?”, „Na co powinnam zwrócić uwagę w nowym związku?”.',
          'Tarot nie odbierze nikomu wolnej woli — ani Tobie, ani drugiej osobie. Może za to pomóc zobaczyć sytuację wyraźniej i podjąć decyzję w zgodzie ze sobą.',
        ],
      },
    ],
  },
  {
    slug: 'jak-zadac-dobre-pytanie-tarotowi',
    title: 'Jak zadać dobre pytanie Tarotowi',
    excerpt:
      'Od pytania zależy jakość odpowiedzi. Pięć prostych zasad, dzięki którym wróżba będzie konkretna i naprawdę pomocna.',
    category: 'Poradnik',
    date: '2026-10-21',
    coverCardId: 2,
    sections: [
      {
        paragraphs: [
          'Tarot odpowiada na pytania, ale nie czyta w myślach. Im jaśniej sformułujesz to, co chcesz wiedzieć, tym trafniej karty — i interpretacja — odniosą się do Twojej sytuacji. Oto zasady, które stosują doświadczeni tarociści.',
        ],
      },
      {
        heading: '1. Pytaj otwarcie, nie tylko „tak” lub „nie”',
        paragraphs: [
          'Pytania zamknięte („Czy dostanę tę pracę?”) dają mało miejsca na interpretację. Lepiej zapytać: „Co powinnam wiedzieć o rozmowie kwalifikacyjnej w przyszłym tygodniu?” albo „Co pomoże mi dostać tę pracę?”. Odpowiedź będzie bogatsza i praktyczniejsza.',
        ],
      },
      {
        heading: '2. Mów o sobie',
        paragraphs: [
          'Karty najlepiej opisują Twoją sytuację, Twoje możliwości i Twoją drogę. Pytanie „Co on o mnie myśli?” jest zrozumiałe, ale jeszcze cenniejsze bywa: „Jak mogę zbudować z nim lepszą relację?”. Masz wpływ na swoje działania — i właśnie o nich Tarot mówi najwięcej.',
        ],
      },
      {
        heading: '3. Bądź konkretna',
        paragraphs: [
          'Zamiast „Co mnie czeka?” zapytaj: „Co czeka mnie w pracy w ciągu najbliższych trzech miesięcy?”. Określony obszar i czas pomagają odczytać karty precyzyjnie.',
        ],
      },
      {
        heading: '4. Jedno pytanie na jeden rozkład',
        paragraphs: [
          'Gdy w jednym pytaniu mieszasz pracę, związek i przeprowadzkę, karty nie wiedzą, do czego się odnieść. Jeśli masz kilka spraw, zadaj je osobno — dlatego w naszych pakietach możesz zadać 3 lub 5 osobnych pytań, a każde dostaje własną kartę.',
        ],
        cardId: 1,
      },
      {
        heading: '5. Zadawaj pytania, na które chcesz znać odpowiedź',
        paragraphs: [
          'Brzmi oczywiście, ale nie zawsze jest. Zanim zapytasz, zastanów się, czy jesteś gotowa usłyszeć odpowiedź — także taką, która nie będzie po Twojej myśli. Tarot najlepiej służy wtedy, gdy traktujesz go jako lustro i podpowiedź, a nie wyrok.',
          'Dobre pytanie to połowa dobrej wróżby. Drugą połowę przyniosą karty.',
        ],
      },
    ],
  },
];

/** All articles, newest first. */
export const BLOG_POSTS: BlogPost[] = [...RECENT_POSTS, ...ARCHIVE_POSTS].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export function readingMinutes(post: BlogPost): number {
  const words = post.sections.flatMap((s) => s.paragraphs).join(' ').split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const formatDatePL = (iso: string) =>
  new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
