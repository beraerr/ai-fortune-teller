/**
 * DEMO CONTENT — fictional reviews for the portfolio version of the site.
 * The /opinie page and the footer label them as demonstration content.
 * Replace with verified reviews from real orders before any commercial use.
 */
export interface Review {
  name: string;
  city: string;
  date: string; // ISO
  rating: 1 | 2 | 3 | 4 | 5;
  service: string;
  text: string;
}

export const REVIEWS: Review[] = [
  // 2023
  { name: 'Magdalena K.', city: 'Lublin', date: '2023-04-18', rating: 5, service: 'Rozkład 3 kart',
    text: 'Pytałam o zmianę pracy, bo od miesięcy nie mogłam się zdecydować. Wróżba nie powiedziała mi „rób to”, tylko pokazała, czego się tak naprawdę boję. Złożyłam wypowiedzenie dwa tygodnie później.' },
  { name: 'Ewa', city: 'Rzeszów', date: '2023-07-02', rating: 4, service: '1 pytanie',
    text: 'Krótko i na temat. Trochę ogólnie przy samej karcie, ale końcówka bardzo trafiona.' },
  { name: 'Joanna W.', city: 'Gdańsk', date: '2023-10-11', rating: 5, service: 'Tarot miłosny',
    text: 'Karta Partnera to była Czwórka Kielichów i to było dokładnie to — on jest obok, ale jakby nieobecny. Rozmawialiśmy potem pierwszy raz od dawna szczerze.' },
  { name: 'Krystyna', city: 'Kielce', date: '2023-12-28', rating: 5, service: 'Tarot roczny',
    text: 'Kupiłam sobie na koniec roku jako prezent. Wydrukowałam i co miesiąc zaglądam, co tam było napisane. Piękna pamiątka.' },

  // 2024
  { name: 'Natalia P.', city: 'Wrocław', date: '2024-02-14', rating: 5, service: 'Tarot miłosny',
    text: 'Walentynki spędziłam sama, więc zrobiłam sobie wróżbę. Spodziewałam się czegoś słodkiego, a dostałam bardzo mądry tekst o tym, czego szukam w związku. Popłakałam się, ale w dobry sposób.' },
  { name: 'Tomasz R.', city: 'Poznań', date: '2024-03-30', rating: 4, service: '3 pytania',
    text: 'Byłem sceptyczny, kupiłem z ciekawości. Odpowiedzi konkretne, każde pytanie osobno. Jedno mniej mi pasowało, dwa bardzo.' },
  { name: 'Agnieszka', city: 'Kraków', date: '2024-05-21', rating: 5, service: 'Krzyż celtycki',
    text: 'Najdłuższa i najdokładniejsza wróżba, jaką dostałam. Karta „Nadzieje i obawy” — Dziewiątka Mieczy — opisała moje bezsenne noce co do joty.' },
  { name: 'Monika S.', city: 'Łódź', date: '2024-07-09', rating: 5, service: 'Rozkład 5 kart',
    text: 'Podoba mi się, że karty losuje się samemu, a nie dostaje się gotowca. Ma się poczucie, że to naprawdę moja wróżba.' },
  { name: 'Ania', city: 'Szczecin', date: '2024-08-26', rating: 3, service: '1 pytanie',
    text: 'Odpowiedź ładnie napisana, ale liczyłam na coś bardziej konkretnego w sprawie terminu. Może po prostu źle zadałam pytanie.' },
  { name: 'Beata L.', city: 'Bydgoszcz', date: '2024-10-15', rating: 5, service: 'Rozkład 3 kart',
    text: 'Trzecia wróżba u Heleny i znowu trafia w punkt. Lubię ten spokojny, ciepły ton — nie straszy, nie obiecuje cudów.' },
  { name: 'Karolina M.', city: 'Warszawa', date: '2024-12-03', rating: 5, service: 'Tarot roczny',
    text: 'Zamówiłam dla siebie i dla mamy. Mama dzwoniła do mnie wzruszona po przeczytaniu swojej.' },

  // 2025
  { name: 'Paulina G.', city: 'Opole', date: '2025-01-12', rating: 5, service: 'Tarot roczny',
    text: 'Styczniowa tradycja. Rok temu karta na lipiec mówiła o zmianie miejsca — przeprowadziłam się w lipcu. Teraz czytam nowy rok z wypiekami.' },
  { name: 'Dorota', city: 'Toruń', date: '2025-02-27', rating: 4, service: 'Rozkład 5 kart',
    text: 'Bardzo dobra interpretacja, tylko czekałam chwilę na płatność BLIK. Sama wróżba — wartościowa.' },
  { name: 'Weronika J.', city: 'Katowice', date: '2025-04-08', rating: 5, service: 'Tarot miłosny',
    text: 'Wyszła mi odwrócona Wieża jako wyzwanie i najpierw się przestraszyłam. A interpretacja była zupełnie inna niż myślałam — o tym, że najgorsze już za nami.' },
  { name: 'Michał D.', city: 'Gdynia', date: '2025-05-19', rating: 5, service: '5 pytań',
    text: 'Kupiłem dla żony na urodziny, skończyło się tak, że oboje siedzieliśmy nad tym cały wieczór. Fajnie, że każde pytanie ma swoją kartę.' },
  { name: 'Izabela', city: 'Białystok', date: '2025-06-23', rating: 5, service: 'Rozkład 3 kart',
    text: 'Pytałam o relację z siostrą. Wskazówki były tak praktyczne, że od razu do niej napisałam.' },
  { name: 'Aleksandra N.', city: 'Kraków', date: '2025-08-04', rating: 5, service: 'Krzyż celtycki',
    text: 'Przed obroną doktoratu potrzebowałam czegoś, co mnie uspokoi. Dostałam dziesięć kart i bardzo mądry tekst o tym, że już wszystko zrobiłam. Obroniłam się :)' },
  { name: 'Renata K.', city: 'Częstochowa', date: '2025-09-15', rating: 4, service: '3 pytania',
    text: 'Dwa pytania — strzał w dziesiątkę, przy trzecim (finanse) trochę ostrożnie. Rozumiem dlaczego, ale chciałam więcej.' },
  { name: 'Sylwia', city: 'Zielona Góra', date: '2025-10-07', rating: 5, service: 'Tarot miłosny',
    text: 'Piękne karty i ta animacja, jak karta leci na swoje miejsce — mam ciarki za każdym razem.' },
  { name: 'Marta B.', city: 'Lublin', date: '2025-11-18', rating: 5, service: 'Rozkład 5 kart',
    text: 'Polecam przeczytać wróżbę dwa razy: raz od razu, raz po kilku dniach. Za drugim razem zobaczyłam w niej dużo więcej.' },
  { name: 'Kinga', city: 'Olsztyn', date: '2025-12-29', rating: 5, service: 'Tarot roczny',
    text: 'Najlepsze 240 zł, jakie wydałam na siebie w tym roku. Plan na rok w dwunastu kartach.' },

  // 2026
  { name: 'Justyna F.', city: 'Warszawa', date: '2026-01-09', rating: 5, service: 'Tarot roczny',
    text: 'Druga roczna wróżba. Zapisuję sobie w kalendarzu przesłanie każdego miesiąca, działa na mnie motywująco.' },
  { name: 'Patrycja', city: 'Radom', date: '2026-02-13', rating: 5, service: 'Tarot miłosny',
    text: 'Zrobiłam razem z chłopakiem, każde myślało o drugim przy tasowaniu. Wyszli nam Kochankowie na przyszłość. Nie musiałam nic więcej czytać :)' },
  { name: 'Ola W.', city: 'Poznań', date: '2026-03-04', rating: 4, service: '1 pytanie',
    text: 'Szybko i ładnie. Przy jednym pytaniu odpowiedź jest krótsza, następnym razem wezmę rozkład.' },
  { name: 'Hanna', city: 'Wrocław', date: '2026-03-28', rating: 5, service: 'Rozkład 3 kart',
    text: 'Pierwszy raz miałam kartę odwróconą i myślałam, że to coś złego. Helena wyjaśniła to tak spokojnie, że teraz się tego nie boję.' },
  { name: 'Emilia Z.', city: 'Gdańsk', date: '2026-04-22', rating: 5, service: 'Krzyż celtycki',
    text: 'Dziesięć kart, a wszystko złożyło się w jedną historię. Czuć, że ktoś naprawdę przeczytał moje pytanie.' },
  { name: 'Grażyna', city: 'Lublin', date: '2026-05-16', rating: 5, service: '3 pytania',
    text: 'Córka mi pokazała tę stronę. Nie znam się na internecie, ale wszystko było proste, a odpowiedzi przyszły też na maila.' },
  { name: 'Kamila R.', city: 'Kraków', date: '2026-06-07', rating: 5, service: 'Rozkład 5 kart',
    text: 'Karta „Nieświadomość” pokazała mi coś, czego naprawdę nie chciałam widzieć. Trudne, ale potrzebne.' },
  { name: 'Wiktoria', city: 'Łódź', date: '2026-07-01', rating: 3, service: 'Rozkład 3 kart',
    text: 'Interpretacja OK, ale tekst trochę za długi jak na trzy karty. Wolałabym krócej.' },
  { name: 'Anna T.', city: 'Katowice', date: '2026-07-24', rating: 5, service: 'Tarot miłosny',
    text: 'Pytałam, czy wrócić do byłego. Wróżba nie odpowiedziała tak/nie, tylko zapytała mnie, czego ja chcę. Chyba tego potrzebowałam.' },
  { name: 'Zuzanna P.', city: 'Warszawa', date: '2026-08-19', rating: 5, service: 'Krzyż celtycki',
    text: 'Przy przeprowadzce za granicę zrobiłam krzyż celtycki. Karta Świat jako wynik — wyjechałam spokojna.' },
  { name: 'Marzena', city: 'Bielsko-Biała', date: '2026-09-10', rating: 5, service: '5 pytań',
    text: 'Za każdym razem podoba mi się, że Helena odwołuje się do obrazków na kartach. Patrzę na kartę i rozumiem, o co chodzi.' },
  { name: 'Daria K.', city: 'Rzeszów', date: '2026-10-03', rating: 5, service: 'Rozkład 3 kart',
    text: 'Trafione w punkt, zwłaszcza Przeszłość. Polecam każdemu, kto stoi przed decyzją.' },
  { name: 'Lena', city: 'Szczecin', date: '2026-10-29', rating: 4, service: 'Tarot miłosny',
    text: 'Bardzo ładne, ciepłe. Odjęłabym gwiazdkę tylko za to, że chciałabym móc dopytać o jedną kartę.' },
  { name: 'Iga M.', city: 'Gdynia', date: '2026-11-14', rating: 5, service: 'Rozkład 5 kart',
    text: 'Robię wróżbę raz w miesiącu, przy nowiu. To już mój mały rytuał.' },
  { name: 'Alicja', city: 'Poznań', date: '2026-11-30', rating: 5, service: 'Tarot roczny',
    text: 'Zamówiłam wcześniej, żeby zacząć grudzień ze spokojną głową. Piękny tekst o całym roku.' },
  { name: 'Oliwia S.', city: 'Kraków', date: '2026-12-04', rating: 5, service: 'Krzyż celtycki',
    text: 'Dla takich wróżb warto czekać te kilkadziesiąt sekund. Bardzo osobista, bardzo dokładna.' },
].sort((a, b) => b.date.localeCompare(a.date)) as Review[];

export function reviewStats(reviews: Review[] = REVIEWS) {
  const count = reviews.length;
  const average = reviews.reduce((s, r) => s + r.rating, 0) / count;
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => r.rating === stars).length,
  }));
  return { count, average, distribution };
}
