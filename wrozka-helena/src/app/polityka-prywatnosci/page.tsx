import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Polityka prywatności | Wróżka Helena', robots: { index: false } };

// TODO(before launch): replace with the final legal text (seller details, NIP, digital-content
// withdrawal rules, complaints, GDPR controller info). The site must not go live with this stub.
export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="max-w-3xl mx-auto px-6 py-20">
          <h1 className="font-playfair italic text-4xl text-slate-900 mb-6">Polityka prywatności</h1>
          <p className="text-slate-600">Dokument w przygotowaniu.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
