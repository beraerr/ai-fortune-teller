import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BLOG_POSTS, formatDatePL, readingMinutes } from '@/lib/blogPosts';
import CardCover from '@/components/CardCover';

export const metadata: Metadata = {
  title: 'Blog o Tarocie | Wróżka Helena',
  description: 'Historia Tarota, znaczenia kart, karty odwrócone, Tarot w miłości i poradniki.',
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="text-center px-6 pt-16 pb-10" data-no-reveal>
          <h1 className="hero-rise font-playfair italic text-4xl lg:text-5xl text-slate-900 mb-5">Blog</h1>
          <p className="hero-rise hero-rise-delay-1 text-slate-600 max-w-2xl mx-auto">
            Historia Tarota, znaczenia kart i praktyczne wskazówki — dla tych, którzy chcą rozumieć karty, a nie tylko
            je losować.
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-12">
          <Link href={`/blog/${featured.slug}`} className="group grid md:grid-cols-2 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-shadow">
            <CardCover cardId={featured.coverCardId} className="h-72 md:h-full min-h-[18rem]" />
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-3">{featured.category}</p>
              <h2 className="font-playfair text-3xl text-slate-900 mb-4 group-hover:underline underline-offset-4">{featured.title}</h2>
              <p className="text-slate-600 leading-relaxed mb-6">{featured.excerpt}</p>
              <p className="text-sm text-slate-500">
                {formatDatePL(featured.date)} · {readingMinutes(featured)} min czytania
              </p>
            </div>
          </Link>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <CardCover cardId={post.coverCardId} className="h-52" />
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-2">{post.category}</p>
                  <h3 className="font-playfair text-lg text-slate-900 mb-3 leading-snug">{post.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{post.excerpt}</p>
                  <p className="text-xs text-slate-500 mt-4">{formatDatePL(post.date)} · {readingMinutes(post)} min</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
