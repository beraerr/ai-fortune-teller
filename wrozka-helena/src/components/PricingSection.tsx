import Link from 'next/link';
import { QUESTION_PACKAGES, type QuestionCount } from '@/lib/packages';

const PricingSection = () => (
  <section className="bg-white section-padding">
    <div className="container-max">
      <div className="text-center mb-16">
        <h2 className="font-playfair text-3xl lg:text-4xl text-gray-900 mb-6">Wróżby online</h2>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Wybierz pakiet, wpisz pytania w formularzu i opłać zamówienie — odpowiedź zobaczysz od razu, a kopię
          otrzymasz na e-mail.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {([1, 3, 5] as QuestionCount[]).map((n) => {
          const p = QUESTION_PACKAGES[n];
          return (
            <div key={n} className="bg-white rounded-lg p-8 text-center space-y-6 shadow-sm border border-gray-100">
              <div className="space-y-2">
                <h3 className="text-gray-600 text-sm font-medium uppercase tracking-wide">{p.label}</h3>
                <div className="font-playfair text-4xl font-bold text-gray-900">{p.pricePLN} zł</div>
                <p className="text-gray-600 text-sm">Odpowiedź od razu po płatności</p>
              </div>
              <Link href={`/#zamow-${n}`} className="btn-primary w-full inline-block">
                Zamów wróżbę
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default PricingSection;
