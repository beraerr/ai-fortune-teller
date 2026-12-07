import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { cardImageSrc, getCardById } from '@/lib/tarotDeck';
import Certificate, { type CertificateData } from '@/components/Certificate';

export const metadata: Metadata = { title: 'O mnie — historia Heleny | Wróżka Helena' };

// DEMO CONTENT: Helena is a fictional character of this portfolio project (see footer).
const CHAPTERS = [
  {
    year: '1997',
    place: 'Lublin',
    cardId: 13,
    title: 'Listopad, w którym wszystko się zatrzymało',
    text: [
      'Miałam szesnaście lat, kiedy tata nie wrócił z pracy. Wypadek na drodze do Puław, mokry asfalt, ciężarówka, która nie wyhamowała. Pamiętam telefon, pamiętam ciszę, która potem zamieszkała w naszym mieszkaniu na długie miesiące.',
      'W szufladzie babci Stefanii leżała stara, wytarta talia kart. Babcia nie wróżyła — mówiła, że „karty są do rozmowy, a nie do strachu”. Któregoś wieczoru rozłożyła je przede mną i zapytała tylko: „Co widzisz?”. Pierwszy raz od pogrzebu zaczęłam mówić. Wtedy jeszcze nie wiedziałam, że ta szuflada zmieni moje życie.',
    ],
  },
  {
    year: '2000–2004',
    place: 'Lublin',
    cardId: 2,
    title: 'Psychologia i nocne zmiany w księgarni',
    text: [
      'Po maturze poszłam na psychologię. Chciałam zrozumieć, dlaczego jedni ludzie po stracie się podnoszą, a inni nie. W nocy pracowałam w księgarni na Starym Mieście — tam, między półkami z ezoteryką, znalazłam pierwsze książki o historii Tarota.',
      'Studia nauczyły mnie słuchać. Karty nauczyły mnie pytać. Długo nie wiedziałam, jak połączyć jedno z drugim.',
    ],
  },
  {
    year: '2004–2006',
    place: 'Marsylia',
    cardId: 0,
    title: 'Podróż do miasta, w którym drukowano Tarota',
    text: [
      'Po dyplomie kupiłam bilet w jedną stronę do Marsylii — miasta, od którego wziął nazwę klasyczny Tarot marsylski. Miałam plecak, słaby francuski i oszczędności na trzy miesiące. Zostałam dwa lata.',
      'Pracowałam w kawiarni przy Vieux-Port. Naprzeciwko był mały sklep z papierem i starymi kartami, prowadzony przez starszą panią — Odile. Przez pierwsze tygodnie tylko kupowałam u niej pocztówki. Potem zaczęłam przychodzić po zamknięciu.',
    ],
  },
  {
    year: '2005',
    place: 'Marsylia',
    cardId: 1,
    title: 'Odile',
    text: [
      'Odile czytała karty od pięćdziesięciu lat i nigdy nie powiedziała nikomu, co go czeka. „Karty nie przepowiadają, ma chérie. Karty pytają. Twoją pracą jest usłyszeć pytanie.” Uczyła mnie patrzeć na obraz zamiast na podręcznik: w którą stronę patrzy postać, co trzyma w dłoni, jaka jest pogoda na karcie.',
      'Przez rok siedziałam przy jej stole i obserwowałam, jak rozmawia z ludźmi. Najwięcej nauczyłam się nie z tego, co mówiła, ale z tego, kiedy milczała.',
    ],
  },
  {
    year: '2007–2009',
    place: 'Londyn',
    cardId: 17,
    title: 'Karty Pameli',
    text: [
      'Odile namówiła mnie, żebym poznała „angielską” talię — tę, którą w 1909 roku narysowała Pamela Colman Smith. Pojechałam do Londynu, pracowałam w antykwariacie w Bloomsbury i godzinami siedziałam w bibliotekach nad historią talii Ridera–Waite’a–Smith, symboliką i tradycją, z której wyrosła.',
      'W 2008 roku zdobyłam tam certyfikat ukończenia kursu symboliki i historii Tarota, a potem przeszłam roczne szkolenie z komunikacji opartej na empatii. To ono nauczyło mnie, jak mówić o trudnych kartach tak, żeby nikogo nie skrzywdzić.',
    ],
  },
  {
    year: '2009 – dziś',
    place: 'Warszawa',
    cardId: 21,
    title: 'Powrót',
    text: [
      'Wróciłam do Polski i zamieszkałam w Warszawie. Najpierw czytałam karty znajomym, potem ich znajomym. Od 2012 roku prowadzę warsztaty dla osób, które chcą nauczyć się czytać Tarota samodzielnie — bez strachu i bez magicznych obietnic.',
      'W kolejnych latach ukończyłam w Krakowie kursy numerologii i astrologii. Dziś łączę je z kartami, kiedy ktoś poda swoją datę urodzenia — liczba i znak zodiaku nie zastępują kart, ale dodają im kontekstu.',
      'Dziś najczęściej przychodzą do mnie ludzie w momencie zmiany: po rozstaniu, przed przeprowadzką, w żałobie. Rozumiem ich lepiej, niż sami myślą. Kiedyś to ja siedziałam przy stole babci i nie umiałam powiedzieć ani słowa.',
    ],
  },
];

const TRAINING = [
  'Psychologia — studia magisterskie, Lublin',
  'Dwa lata praktyki u Odile, Marsylia (Tarot marsylski)',
  'Certyfikat: symbolika i historia Tarota, Londyn',
  'Szkolenie z komunikacji opartej na empatii (rok), Londyn',
  'Certyfikat: numerologia, Kraków',
  'Certyfikat: astrologia — horoskop urodzeniowy, Kraków',
  'Ponad 15 lat prowadzenia warsztatów Tarota',
];

const CERTIFICATES: CertificateData[] = [
  { title: 'Certyfikat praktyki', course: 'Tarot marsylski — dwuletnia praktyka czytania kart', issuer: 'Atelier Odile · Marseille', place: 'Marsylia', year: '2006', number: 'AO-06-014' },
  { title: 'Certyfikat ukończenia', course: 'Symbolika i historia Tarota Ridera–Waite’a–Smith', issuer: 'Kurs symboliki Tarota · Londyn', place: 'Londyn', year: '2008', number: 'LT-08-112' },
  { title: 'Certyfikat ukończenia', course: 'Numerologia — wibracje liczb i data urodzenia', issuer: 'Kurs numerologii · Kraków', place: 'Kraków', year: '2011', number: 'KN-11-037' },
  { title: 'Certyfikat ukończenia', course: 'Astrologia — horoskop urodzeniowy i tranzyty', issuer: 'Kurs astrologii · Kraków', place: 'Kraków', year: '2014', number: 'KA-14-205' },
];

const card = (id: number) => getCardById(id)!;

export default function OMniePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#0b1026] via-indigo-950 to-[#0b1026] text-white" data-no-reveal>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(252,211,77,0.18),transparent_60%)]" />
          <div className="relative max-w-3xl mx-auto px-6 py-24 text-center">
            <p className="hero-rise text-xs tracking-[0.3em] text-amber-200/80 mb-6">O MNIE</p>
            <h1 className="hero-rise hero-rise-delay-1 font-playfair italic text-4xl lg:text-5xl leading-tight mb-8">
              „Karty nie przepowiadają. Karty pytają.”
            </h1>
            <p className="hero-rise hero-rise-delay-2 text-slate-300 text-lg leading-relaxed">
              Nazywam się Helena. Od ponad dwudziestu lat pomagam ludziom usłyszeć pytanie, które naprawdę zadają —
              wtedy, kiedy sami jeszcze nie potrafią go wypowiedzieć.
            </p>
            <p className="hero-rise hero-rise-delay-3 text-[11px] text-slate-500 mt-8">Postać fikcyjna — treść demonstracyjna projektu portfolio.</p>
          </div>
        </section>

        {/* Timeline */}
        <section className="max-w-4xl mx-auto px-6 py-20">
          <div className="relative">
            <div className="absolute left-[2.6rem] sm:left-[3.1rem] top-2 bottom-2 w-px bg-gradient-to-b from-amber-300 via-slate-200 to-amber-300" />
            <div className="space-y-16">
              {CHAPTERS.map((ch) => {
                const c = card(ch.cardId);
                return (
                  <article key={ch.year + ch.title} className="relative flex gap-6 sm:gap-10">
                    <div className="shrink-0 relative z-10">
                      <img src={cardImageSrc(c)} alt={c.namePL} className="w-[5.2rem] sm:w-[6.2rem] rounded-md shadow-xl ring-4 ring-white" />
                    </div>
                    <div className="pt-1">
                      <p className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-1">
                        {ch.year} · {ch.place}
                      </p>
                      <h2 className="font-playfair text-2xl text-slate-900 mb-4">{ch.title}</h2>
                      {ch.text.map((p) => (
                        <p key={p.slice(0, 30)} className="text-slate-600 leading-[1.85] mb-4">
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Training + approach */}
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-playfair text-2xl text-slate-900 mb-6">Wykształcenie i praktyka</h2>
              <ul className="space-y-3">
                {TRAINING.map((t) => (
                  <li key={t} className="flex gap-3 text-slate-700">
                    <span className="text-amber-500">✦</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-playfair text-2xl text-slate-900 mb-6">Jak pracuję</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Nie straszę i nie obiecuję cudów. Karta Śmierci nie oznacza śmierci, a Kochankowie nie gwarantują ślubu.
                  Czytam obraz, pozycję i Twoje pytanie — i staram się, żeby po wróżbie było Ci jaśniej, a nie ciężej.
                </p>
                <p>
                  Jeśli widzę, że ktoś potrzebuje lekarza, prawnika albo terapeuty, mówię o tym wprost. Tarot jest lustrem,
                  nie zastępuje pomocy specjalisty.
                </p>
                <p>
                  Interpretacje na tej stronie przygotowuje wirtualna Helena — asystentka AI, która czyta karty w moim
                  duchu: uważnie, ciepło i konkretnie. Karty zawsze losujesz sam.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pt-20">
          <h2 className="font-playfair text-3xl text-slate-900 text-center mb-3">Certyfikaty</h2>
          <p className="text-center text-slate-600 mb-12">Tarot, numerologia i astrologia — wiedza zdobywana przez ponad dwadzieścia lat.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATES.map((c) => (
              <Certificate key={c.number} cert={c} />
            ))}
          </div>
          <p className="text-center text-[11px] text-slate-400 mt-6">Dokumenty demonstracyjne — postać i instytucje są fikcyjne.</p>
        </section>

        <section className="max-w-3xl mx-auto px-6 py-20 text-center">
          <p className="font-playfair italic text-2xl text-slate-800 mb-8">
            Babcia powtarzała: „Najpierw posłuchaj, potem rozkładaj”. Ja dodaję: a potem zrób jeden mały krok.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/wrozby" className="btn-primary inline-block">Wylosuj karty</Link>
            <Link href="/warsztaty" className="inline-block rounded border border-slate-300 px-6 py-3 text-slate-800 hover:border-slate-900 transition-colors">
              Warsztaty
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
