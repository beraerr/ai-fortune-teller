import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Kontakt | Wróżka Helena' };

export default function KontaktPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="max-w-3xl mx-auto px-6 py-20 text-center">
          <h1 className="font-playfair italic text-4xl text-slate-900 mb-6">Kontakt</h1>
          <p className="text-slate-600 leading-relaxed mb-8">
            Masz pytanie dotyczące zamówienia, płatności lub otrzymanej wróżby? Napisz do nas — odpowiadamy w ciągu
            jednego dnia roboczego. W wiadomości podaj adres e-mail użyty przy zamówieniu.
          </p>
          {SITE.contactEmail ? (
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="inline-block rounded bg-slate-900 text-white px-8 py-3 hover:bg-slate-700 transition-colors"
            >
              {SITE.contactEmail}
            </a>
          ) : (
            <p className="text-sm text-rose-600">Ustaw NEXT_PUBLIC_CONTACT_EMAIL w pliku .env.local.</p>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
