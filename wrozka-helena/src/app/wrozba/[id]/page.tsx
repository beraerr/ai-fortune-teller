import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReadingView from '@/components/tarot/ReadingView';

export const metadata: Metadata = { title: 'Twoja wróżba | Wróżka Helena', robots: { index: false, follow: false } };

export default async function WrozbaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ReadingView orderId={id} />
      </main>
      <Footer />
    </div>
  );
}
