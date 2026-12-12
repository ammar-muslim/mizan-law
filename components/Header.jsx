'use client';
import { useState } from 'react';
import Link from 'next/link';
import { site } from '../lib/site';

const nav = [
  { href: '/', label: 'الرئيسية' },
  { href: '/about', label: 'عن المكتب' },
  { href: '/practices', label: 'مجالات العمل' },
  { href: '/team', label: 'الفريق' },
  { href: '/insights', label: 'مقالات' },
  { href: '/contact', label: 'تواصل' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/95 backdrop-blur">
      <div className="hidden border-b border-ink/10 bg-ink text-ivory/70 md:block">
        <div className="wrap flex h-9 items-center justify-between text-[11.5px]">
          <div className="flex items-center gap-5">
            <span dir="ltr">{site.phone}</span>
            <span className="text-ivory/30">|</span>
            <span>{site.hours}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/en" className="hover:text-bronze">English</Link>
            <span className="text-ivory/30">|</span>
            <span className="text-ivory/50">الرياض · جدة · دبي</span>
          </div>
        </div>
      </div>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center border border-bronze/50">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A8834F" strokeWidth="1.3">
              <path d="M12 3v18M5 7h14M7 7l-3 6h6L7 7zM17 7l-3 6h6l-3-6z" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg">{site.name}</span>
            <span className="block text-[10.5px] text-slate2">للمحاماة والاستشارات القانونية</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (<Link key={n.href} href={n.href} className="navlink">{n.label}</Link>))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="btn-primary text-[13px]">اطلب استشارة</Link>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="القائمة" className="grid h-10 w-10 place-items-center border border-ink/15 lg:hidden">
          <span className="space-y-1.5">
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-5 bg-ink" />
          </span>
        </button>
      </div>
      {open && (
        <div className="border-t border-ink/10 bg-ivory lg:hidden">
          <div className="wrap flex flex-col py-3">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink/5 py-3 text-sm text-ink/80">{n.label}</Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-4">اطلب استشارة</Link>
          </div>
        </div>
      )}
    </header>
  );
}
