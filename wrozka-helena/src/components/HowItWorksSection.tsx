const STEPS = [
  { n: '01', title: 'Zadaj pytanie lub wylosuj karty', text: 'Wpisz pytanie w formularzu albo wybierz rozkład Tarota i sam wylosuj karty z potasowanej talii.' },
  { n: '02', title: 'Opłać zamówienie', text: 'Bezpieczna płatność kartą, BLIK lub Przelewy24 przez Stripe. Płacisz jednorazowo, bez abonamentu.' },
  { n: '03', title: 'Odbierz interpretację', text: 'Odpowiedź zobaczysz od razu na ekranie, a jej kopię otrzymasz na swój adres e-mail.' },
];

const HowItWorksSection = () => (
  <section className="bg-white section-padding">
    <div className="container-max">
      <h2 className="font-playfair text-3xl text-center text-gray-900 mb-12">Jak to działa?</h2>
      <div className="grid md:grid-cols-3 gap-10">
        {STEPS.map((s) => (
          <div key={s.n} className="text-center md:text-left">
            <p className="font-playfair text-5xl text-gray-200 mb-3">{s.n}</p>
            <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
