'use client';

import { useEffect, useState } from 'react';
import { handlePayment } from '@/lib/stripe';
import { QUESTION_PACKAGES, type QuestionCount } from '@/lib/packages';

const HeroSection = () => {
  const [count, setCount] = useState<QuestionCount>(1);
  const [form, setForm] = useState({ name: '', email: '', birthDate: '' });
  const [questions, setQuestions] = useState<string[]>(['', '', '', '', '']);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Pricing cards link to #zamow-1 / #zamow-3 / #zamow-5 to preselect a package.
  useEffect(() => {
    const apply = () => {
      const m = window.location.hash.match(/^#zamow-(1|3|5)$/);
      if (m) setCount(Number(m[1]) as QuestionCount);
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const pkg = QUESTION_PACKAGES[count];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const asked = questions.slice(0, count).map((q) => q.trim());
    const err = !form.name.trim()
      ? 'Podaj swoje imię.'
      : !/^\S+@\S+\.\S+$/.test(form.email.trim())
        ? 'Podaj poprawny adres e-mail — wyślemy na niego odpowiedź.'
        : asked.some((q) => !q)
          ? count === 1
            ? 'Wpisz swoje pytanie.'
            : `Wpisz wszystkie ${count} pytania.`
          : '';
    setError(err);
    if (err) return;
    setSubmitting(true);
    await handlePayment(pkg.packageType, {
      name: form.name.trim(),
      email: form.email.trim(),
      birthDate: form.birthDate || undefined,
      questions: asked,
    });
    setSubmitting(false);
  };

  const input =
    'w-full max-w-2xl px-5 py-4 border border-gray-300 rounded bg-white focus:outline-none focus:border-gray-500 text-gray-800 text-base transition-colors';

  return (
    <section id="zamow" className="bg-white py-8 lg:py-14 scroll-mt-24" data-no-reveal>
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-32">
          <div className="flex-1 max-w-3xl w-full hero-rise">
            <h1 className="font-playfair text-4xl lg:text-5xl font-light text-gray-800 leading-relaxed mb-8">
              <em className="italic font-light text-gray-700">Wróżby online</em> — poznaj odpowiedzi na nurtujące Cię
              pytania
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-8 max-w-xl">
              Zadaj pytanie, a otrzymasz szczegółową odpowiedź opartą na kartach Tarota — od razu po płatności, na
              ekranie i na e-mail.
            </p>

            <form onSubmit={submit} className="space-y-5 mb-10" noValidate>
              <div className="flex gap-2 max-w-2xl" role="radiogroup" aria-label="Pakiet">
                {([1, 3, 5] as QuestionCount[]).map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={count === n}
                    onClick={() => setCount(n)}
                    className={`flex-1 rounded border px-3 py-3 text-sm transition-colors ${
                      count === n ? 'border-gray-800 bg-gray-800 text-white' : 'border-gray-300 text-gray-700 hover:border-gray-500'
                    }`}
                  >
                    <span className="block">{QUESTION_PACKAGES[n].label}</span>
                    <span className="block font-semibold">{QUESTION_PACKAGES[n].pricePLN} zł</span>
                  </button>
                ))}
              </div>

              <div>
                <label htmlFor="name">Imię:</label>
                <input id="name" className={input} placeholder="Twoje imię" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label htmlFor="email">Adres e-mail:</label>
                <input id="email" type="email" className={input} placeholder="Twój adres e-mail" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label htmlFor="birthDate">Data urodzenia (opcjonalnie):</label>
                <input id="birthDate" type="date" className={input} value={form.birthDate}
                  onChange={(e) => setForm({ ...form, birthDate: e.target.value })} />
              </div>
              {Array.from({ length: count }, (_, i) => (
                <div key={i} className="slot-pop">
                  <label htmlFor={`q${i}`}>{count === 1 ? 'Twoje pytanie:' : `Pytanie ${i + 1}:`}</label>
                  <textarea
                    id={`q${i}`}
                    rows={count === 1 ? 4 : 2}
                    maxLength={400}
                    className={`${input} resize-none`}
                    placeholder="Wpisz pytanie, na które chcesz otrzymać odpowiedź"
                    value={questions[i]}
                    onChange={(e) => setQuestions(questions.map((q, j) => (j === i ? e.target.value : q)))}
                  />
                </div>
              ))}

              {error && <p className="text-sm text-rose-600">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full max-w-2xl bg-gray-800 text-white px-6 py-4 rounded font-medium hover:bg-gray-700 transition-colors text-base uppercase tracking-wide disabled:opacity-60"
              >
                {submitting ? 'Przekierowuję do płatności…' : `Zamów wróżbę — ${pkg.pricePLN} zł`}
              </button>
              <p className="text-xs text-gray-500 max-w-2xl">
                Wróżby mają charakter rozrywkowy i są przeznaczone dla osób pełnoletnich.
              </p>
            </form>

            <div className="flex justify-center mt-10">
              <img src="/images/icons/moon_phase.png" alt="" className="h-6 w-auto opacity-70" />
            </div>
          </div>

          <div className="flex-1 max-w-2xl">
            <div className="mb-10 hero-rise hero-rise-delay-1">
              <img
                src="/images/backgrounds/register_page.png"
                alt="Karty Tarota i świece"
                className="w-full h-auto object-cover rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-5 text-base leading-relaxed hero-rise hero-rise-delay-2 text-gray-700">
              <p className="font-playfair text-xl text-gray-800">
                Nazywam się <strong className="italic font-normal">Helena</strong>. Od ponad dwudziestu lat siadam
                z ludźmi przy kartach.
              </p>
              <p>
                Najpierw w małym pokoju nad księgarnią w Lublinie, potem w gabinecie na warszawskim Mokotowie, na
                warsztatach, a od kilku lat także tutaj. Przychodzą do mnie w chwilach, w których trudno zebrać myśli:
                po rozstaniu, przed przeprowadzką, kiedy praca przestaje cieszyć — albo wtedy, gdy coś w środku podpowiada,
                że czas na zmianę.
              </p>
              <p>
                Nie mówię nikomu, co ma zrobić. Pomagam zobaczyć to, co już czujesz — wyraźniej i spokojniej. Wiele osób
                pisze do mnie po latach: że wróżba była początkiem rozmowy, na którą długo nie mieli odwagi, że pomogła
                odejść albo zostać, że pierwszy raz od dawna poczuli się wysłuchani. Dla takich wiadomości robię to, co
                robię.
              </p>
              <p>
                Zadaj pytanie albo wylosuj karty. Jestem tu dla Ciebie — także o trzeciej w nocy, kiedy myśli nie dają
                zasnąć.
              </p>
              <p className="font-playfair italic text-gray-500">— Helena</p>
              <div className="flex items-center text-green-600 pt-4">
                <span className="w-3 h-3 bg-green-600 rounded-full mr-3 animate-pulse" />
                <span className="text-sm font-medium uppercase tracking-wide">Dostępna 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
