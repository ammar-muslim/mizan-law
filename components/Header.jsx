'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { site } from '../lib/site';
import Logo from './Logo';

const nav = [
  { href: '/practices', label: 'المجالات' },
  { href: '/team', label: 'الفريق' },
  { href: '/insights', label: 'مقالات' },
  { href: '/about', label: 'عن المكتب' },
  { href: '/contact', label: 'تواصل' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [tight, setTight] = useState(false);
  useEffect(() => {
    const onScroll = () => setTight(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-50 bg-paper/95 backdrop-blur transition-all duration-500 ${tight ? 'shadow-[0_1px_0_rgba(14,27,42,.14)]' : ''}`}>
      <div className="hidden border-b border-ink/10 md:block">
        <div className="shell flex h-9 items-center justify-between">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink/45">Riyadh · Jeddah · Dubai · Since 1998</p>
          <div className="flex items-center gap-6 text-[11px] text-ink/50">
            <span>{site.hours}</span>
            <span className="h-3 w-px bg-ink/15" />
            <a href={`tel:${site.phoneHref}`} dir="ltr" className="hover:text-copper">{site.phone}</a>
          </div>
        </div>
      </div>
      <div className={`shell flex items-center justify-between transition-all duration-500 ${tight ? 'h-16' : 'h-24'}`}>
        <Logo markSize={tight ? 26 : 30} />
        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="group relative text-[13.5px] text-ink/70 transition-colors hover:text-ink">
              {n.label}
              <span className="absolute -bottom-1 start-0 h-px w-0 bg-copper transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link href="/contact" className="btn-line py-2.5 text-[12px]">اطلب استشارة</Link>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="القائمة" className="flex h-10 w-10 items-center justify-center border border-ink/20 lg:hidden">
          <span className="space-y-[5px]">
            <span className="block h-px w-5 bg-ink" /><span className="block h-px w-5 bg-ink" /><span className="block h-px w-5 bg-ink" />
          </span>
        </button>
      </div>
      {open && (
        <div className="border-t border-ink/10 lg:hidden">
          <div className="shell flex flex-col py-4">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink/10 py-4 text-[15px]">{n.label}</Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-solid mt-5">اطلب استشارة</Link>
          </div>
        </div>
      )}
    </header>
  );
}
