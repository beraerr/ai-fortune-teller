'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cardImageSrc, getCardById } from '@/lib/tarotDeck';

const SPREAD_LINKS = [
  { href: '/tarot/milosny', label: 'Tarot miłosny', cardId: 6 },
  { href: '/tarot/3-karty', label: 'Tarot z 3 kart', cardId: 2 },
  { href: '/tarot/5-kart', label: 'Tarot z 5 kart', cardId: 1 },
  { href: '/tarot/krzyz-celtycki', label: 'Krzyż celtycki', cardId: 10 },
  { href: '/tarot/roczny', label: 'Tarot roczny', cardId: 21 },
] as const;

const MAIN_LINKS = [
  { href: '/o-mnie', label: 'O mnie' },
  { href: '/cennik', label: 'Cennik' },
  { href: '/opinie', label: 'Opinie' },
  { href: '/warsztaty', label: 'Warsztaty' },
  { href: '/blog', label: 'Blog' },
] as const;

const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu on navigation and on Escape; lock page scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);
  const navLink = (href: string) =>
    `relative font-lato uppercase text-sm tracking-wider font-medium transition-colors after:absolute after:left-0 after:-bottom-1.5 after:h-px after:bg-amber-500 after:transition-all after:duration-300 ${
      isActive(href) ? 'text-gray-900 after:w-full' : 'text-gray-600 hover:text-gray-900 after:w-0 hover:after:w-full'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-gray-100 transition-shadow duration-300">
      <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between h-16 md:h-24">
          <Link href="/" className="flex items-center shrink-0" aria-label="Wróżka Helena — strona główna">
            <img src="/images/icons/logo-tight.png" alt="Wróżka Helena" className="h-9 md:h-11 w-auto" />
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            <div className="relative group">
              <button className={`${navLink('/tarot')} flex items-center`}>
                Tarot
                <svg className="ml-1.5 w-4 h-4 transition-transform group-hover:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="absolute top-full -left-4 pt-4 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300">
                <div className="w-64 bg-white shadow-xl border border-gray-100 rounded-2xl py-2">
                  {SPREAD_LINKS.map((s) => (
                    <Link key={s.href} href={s.href} className="flex items-center gap-3 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors">
                      <img src={cardImageSrc(getCardById(s.cardId)!)} alt="" className="w-6 rounded-sm shadow" />
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {MAIN_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={navLink(l.href)}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden -mr-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setOpen(true)}
            aria-label="Otwórz menu"
            aria-expanded={open}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={1.8} d="M4 7h16M4 12h16M10 17h10" />
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile full-screen menu */}
      <div
        className={`md:hidden fixed inset-0 z-[70] transition-opacity duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1026] via-indigo-950 to-[#0b1026]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(252,211,77,0.15),transparent_55%)]" />

        <div className={`relative h-full flex flex-col px-6 pb-8 overflow-y-auto transition-transform duration-500 ${open ? 'translate-y-0' : '-translate-y-4'}`}>
          <div className="flex items-center justify-between h-16 shrink-0">
            <Link href="/" className="flex items-center gap-2.5">
              <img src="/images/icons/crystal-ball.png" alt="" className="w-8 h-8 invert" />
              <span className="font-playfair text-white text-lg">Wróżka Helena</span>
            </Link>
            <button onClick={() => setOpen(false)} aria-label="Zamknij menu" className="-mr-2 p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth={1.8} d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* shrink-0 everywhere: on short screens the panel scrolls instead of squeezing the card row */}
          <p className="shrink-0 mt-6 mb-3 text-[11px] tracking-[0.3em] text-amber-200/70">TAROT</p>
          <div className="shrink-0 -mx-6 px-6 flex gap-3 overflow-x-auto overflow-y-hidden pb-2 [scrollbar-width:none]">
            {SPREAD_LINKS.map((s, i) => (
              <Link
                key={s.href}
                href={s.href}
                className="shrink-0 w-24 text-center"
                style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
              >
                <img
                  src={cardImageSrc(getCardById(s.cardId)!)}
                  alt=""
                  className={`w-24 rounded-md shadow-lg ring-1 ring-amber-200/30 transition-all duration-500 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
                  style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
                />
                <span className="block mt-2 text-[11px] leading-tight uppercase text-slate-200">{s.label}</span>
              </Link>
            ))}
          </div>

          <nav className="shrink-0 mt-8 flex flex-col">
            {MAIN_LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-3 border-b border-white/10 font-playfair text-2xl transition-all duration-500 ${
                  isActive(l.href) ? 'text-amber-200' : 'text-white hover:text-amber-200'
                } ${open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'}`}
                style={{ transitionDelay: open ? `${250 + i * 60}ms` : '0ms' }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="shrink-0 mt-auto pt-8 flex items-center justify-end">
            <Link href="/#zamow" className="rounded-full bg-amber-300 text-slate-900 text-sm font-semibold px-5 py-2.5">
              Zadaj pytanie
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
