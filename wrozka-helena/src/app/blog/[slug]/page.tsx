import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BLOG_POSTS, formatDatePL, getPost, readingMinutes } from '@/lib/blogPosts';
import { cardImageSrc, getCardById } from '@/lib/tarotDeck';
import CardCover from '@/components/CardCover';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: `${post.title} | Wróżka Helena`, description: post.excerpt } : {};
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section data-no-reveal>
          <CardCover cardId={post.coverCardId} className="h-72 sm:h-96" />
        </section>

        <article className="max-w-2xl mx-auto px-6 py-14">
          <Link href="/blog" className="text-sm text-slate-500 hover:text-slate-900">← Wszystkie artykuły</Link>
          <p className="text-xs uppercase tracking-[0.2em] text-amber-700 mt-8 mb-3">{post.category}</p>
          <h1 className="font-playfair text-3xl sm:text-4xl text-slate-900 leading-tight mb-4">{post.title}</h1>
          <p className="text-sm text-slate-500 mb-10">
            {formatDatePL(post.date)} · {readingMinutes(post)} min czytania
          </p>

          {post.sections.map((section, i) => {
            const card = section.cardId !== undefined ? getCardById(section.cardId) : undefined;
            return (
              <section key={i} className="mb-8">
                {section.heading && <h2 className="font-playfair text-2xl text-slate-900 mt-12 mb-4">{section.heading}</h2>}
                {card && (
                  <figure className="float-right ml-6 mb-4 w-28 sm:w-32">
                    <img src={cardImageSrc(card)} alt={card.namePL} className="rounded-md shadow-lg w-full" />
                    <figcaption className="text-[11px] text-slate-500 text-center mt-2">{card.namePL}</figcaption>
                  </figure>
                )}
                {section.paragraphs.map((p, j) => (
                  <p
                    key={j}
                    className={`text-slate-700 text-[17px] leading-[1.85] mb-5 ${
                      i === 0 && j === 0
                        ? 'first-letter:font-playfair first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:text-slate-900'
                        : ''
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </section>
            );
          })}

          <div className="clear-both mt-14 rounded-2xl bg-slate-900 text-white p-8 text-center">
            <p className="font-playfair text-2xl mb-3">Sprawdź, co karty mówią o Tobie</p>
            <p className="text-slate-300 text-sm mb-6">Wylosuj karty za darmo i zobacz ich znaczenie w swoim rozkładzie.</p>
            <Link href="/wrozby" className="inline-block rounded-full bg-amber-300 text-slate-900 font-semibold px-8 py-3 hover:bg-amber-200 transition-colors">
              Wybierz rozkład
            </Link>
          </div>
        </article>

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <h2 className="font-playfair text-2xl text-slate-900 mb-6">Czytaj także</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {others.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow">
                <CardCover cardId={p.coverCardId} className="h-44" />
                <div className="p-5">
                  <h3 className="font-playfair text-lg text-slate-900 leading-snug">{p.title}</h3>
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
