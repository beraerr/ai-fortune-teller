import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Opinie | Wróżka Helena' };

// Real customer reviews will be collected after purchase and shown here
// (only verified orders, with the date and the purchased service).
export default function OpiniePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="max-w-3xl mx-auto px-6 py-20 text-center">
          <h1 className="font-playfair italic text-4xl text-slate-900 mb-6">Opinie</h1>
          <p className="text-slate-600 leading-relaxed mb-4">
            Dopiero startujemy, dlatego nie ma tu jeszcze opinii. Publikujemy wyłącznie opinie osób, które naprawdę
            skorzystały z wróżby — każda będzie oznaczona datą i rodzajem zamówionej usługi.
          </p>
          <p className="text-slate-600 leading-relaxed mb-10">
            Po otrzymaniu wróżby dostaniesz e-mail z prośbą o krótką ocenę. Będziemy wdzięczni za każdą szczerą opinię.
          </p>
          <Link href="/wrozby" className="btn-primary inline-block">
            Wylosuj karty
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
