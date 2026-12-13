'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site, WA } from '../lib/site';
import Logo from './Logo';
import LiveDate from './LiveDate';

const navAr = [
  { href: '/practices', label: 'المجالات' },
  { href: '/team', label: 'الفريق' },
  { href: '/lawyers', label: 'ابحث عن محامٍ' },
  { href: '/insights', label: 'مقالات' },
  { href: '/cases', label: 'دراسات حالة' },
  { href: '/about', label: 'عن المكتب' },
  { href: '/awards', label: 'الاعتمادات' },
  { href: '/contact', label: 'تواصل' },
];
const navEn = [
  { href: '/en', label: 'Home' },
  { href: '/en/practices', label: 'Practices' },
  { href: '/en/team', label: 'Team' },
  { href: '/en/contact', label: 'Contact' },
];
const toEn = (path) => {
  const p = (path || '/').replace(/\/$/, '');
  if (p === '' || p === '/mizan-law') return '/en';
  if (p.endsWith('/practices')) return '/en/practices';
  if (p.endsWith('/team')) return '/en/team';
  if (p.endsWith('/contact')) return '/en/contact';
  return '/en';
};
const toAr = (path) => {
  const p = (path || '/en').replace('/en', '').replace(/\/$/, '');
  return p === '' ? '/' : p;
};

export default function Header() {
  const pathname = usePathname() || '';
  const en = pathname.startsWith('/en');
  const nav = en ? navEn : navAr;
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  return (
    <header className="mizan-header sticky top-0 z-50">
      <div className="mizan-topbar hidden border-b md:block">
        <div className="shell flex h-7 items-center justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em]">{en ? 'Legal Counsel · Riyadh · Jeddah · Dubai' : 'Riyadh · Jeddah · Dubai · Since 1998'}</p>
          <div className="flex items-center gap-4 text-[10px]">
            <LiveDate en={en} />
            <span className="h-3 w-px bg-current opacity-20" />
            <span>{en ? 'Sun – Thu, 9:00 am – 6:00 pm' : site.hours}</span>
            <span className="h-3 w-px bg-current opacity-20" />
            <a href={`mailto:${site.email}`} dir="ltr">{site.email}</a>
            <span className="h-3 w-px bg-current opacity-20" />
            <Link href={en ? toAr(pathname) : toEn(pathname)} className="mizan-language" aria-label={en ? 'النسخة العربية' : 'English version'}>{en ? 'العربية' : 'EN'}</Link>
          </div>
        </div>
      </div>
      <div className="shell mizan-nav flex h-[68px] items-center justify-between">
        <Logo markSize={26} />
        <nav aria-label={en ? 'Main navigation' : 'القائمة الرئيسية'} className="hidden items-center gap-5 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="mizan-nav__link">{n.label}</Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link href={en ? '/en/contact' : '/contact'} className="mizan-header-cta">{en ? 'Request a consultation' : 'اطلب استشارة'}</Link>
        </div>
        <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="تواصل عبر واتساب" className="ms-auto me-3 flex h-10 w-10 items-center justify-center border border-ink/25 text-copper sm:hidden">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L4 20.4l1.4-4A8.4 8.4 0 1 1 20.5 11.6Z"/><path d="M8.7 9.2c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.6 1.4c.1.2 0 .4-.1.5l-.4.4c-.1.1-.2.3-.1.5.2.4.9 1.4 1.9 1.8.2.1.4.1.5-.1l.4-.5c.1-.1.3-.2.5-.1l1.4.7c.2.1.3.2.3.4 0 .5-.2 1.1-.6 1.4-.4.3-1 .4-1.6.2-1.2-.4-2.5-1.2-3.4-2.3-.8-1-1.3-2-1.4-2.7 0-.6.1-1.1.2-1.4Z"/></svg>
        </a>
        <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={open} aria-controls="mizan-mobile-nav" className="flex h-10 w-10 items-center justify-center border border-ink/20 lg:hidden">
          <span className="space-y-[5px]"><span className="block h-px w-5 bg-ink"/><span className="block h-px w-5 bg-ink"/><span className="block h-px w-5 bg-ink"/></span>
        </button>
      </div>
      {open && <div id="mizan-mobile-nav" className="border-t border-ink/10 lg:hidden"><div className="shell flex flex-col py-4">
        {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink/10 py-4 text-[15px]">{n.label}</Link>)}
        <Link href={en ? '/en/contact' : '/contact'} onClick={() => setOpen(false)} className="btn-solid mt-5">{en ? 'Request a consultation' : 'اطلب استشارة'}</Link>
      </div></div>}
    </header>
  );
}