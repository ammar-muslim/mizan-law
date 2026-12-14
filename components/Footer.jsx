'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '../lib/site';
import { practices } from '../lib/practices';
import { Mark } from './Logo';

const practiceNamesEn = { corporate:'Corporate & Investment', ma:'Mergers & Acquisitions', arbitration:'Arbitration', litigation:'Litigation', employment:'Employment', realestate:'Real Estate', regulatory:'Regulatory', ip:'Intellectual Property' };

export default function Footer() {
  const path = usePathname() || '';
  const en = path.startsWith('/en');
  return (
    <footer className="mt-16 border-t border-ink/15 bg-ink text-paper">
      <div className="shell grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 text-copper"><Mark size={34} /><p className="display text-[32px] leading-none text-paper">{site.name}</p></div>
          <p dir="ltr" className="mt-3 text-start font-mono text-[9px] uppercase tracking-[0.24em] text-paper/40">Mizan &amp; Partners · Legal Counsel</p>
          <p className="mt-6 max-w-xs text-[13.5px] leading-[2] text-paper/55">
            {en ? 'Legal counsel for companies and investors across transactions, disputes and compliance.' : 'مساندة قانونية للشركات والمستثمرين في المعاملات والمنازعات والامتثال.'}
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="mb-5 text-[11.5px] text-copper">{en ? 'Practice Areas' : 'المجالات'}</p>
          <ul className="space-y-2.5 text-[13.5px] text-paper/60">
            {practices.slice(0, 6).map((p) => (
              <li key={p.slug}><Link href={en ? '/en/practices' : `/practices/${p.slug}`} className="transition-colors hover:text-copper">{en ? practiceNamesEn[p.slug] : p.title}</Link></li>
            ))}
            <li><Link href={en ? '/en/practices' : '/practices'} className="text-copper">{en ? 'All practice areas' : 'الفهرس الكامل'}</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="mb-5 text-[11.5px] text-copper">{en ? 'Scope & jurisdiction' : 'نطاق العمل'}</p>
          <p className="max-w-[22rem] text-[13px] leading-[2] text-paper/55">{en ? 'The relevant jurisdiction and service scope are determined by the matter, its location and the applicable rules.' : 'يُحدد الاختصاص ونطاق الخدمة بحسب طبيعة المسألة ومكانها والأنظمة ذات الصلة.'}</p>
        </div>
        <div className="lg:col-span-2">
          <p className="mb-5 text-[11.5px] text-copper">{en ? 'Contact' : 'تواصل'}</p>
          <ul className="space-y-3 text-[13px] text-paper/55">
            <li>{site.email}</li>
            {en ? (
              <>
                <li><Link href="/en/team" className="hover:text-copper">Practice responsibilities</Link></li>
                <li><Link href="/en/contact" className="text-copper">Contact us</Link></li>
              </>
            ) : (
              <>
                <li><Link href="/cases" className="hover:text-copper">منهج قراءة الملفات</Link></li>
                <li><Link href="/lawyers" className="hover:text-copper">الأدوار المهنية</Link></li>
                <li><Link href="/why-us" className="hover:text-copper">طريقة العمل</Link></li>
                <li><Link href="/awards" className="hover:text-copper">معايير العمل</Link></li>
                <li><Link href="/careers" className="hover:text-copper">الوظائف</Link></li>
                <li><Link href="/faq" className="hover:text-copper">أسئلة شائعة</Link></li>
                <li><Link href="/privacy" className="hover:text-copper">سياسة الخصوصية</Link></li>
                <li><Link href="/contact" className="text-copper">تواصل معنا</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="shell flex flex-col gap-3 pb-28 pt-5 text-[11px] sm:pb-24 sm:pt-5 text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{en ? '© 2026 Mizan & Partners' : `© ٢٠٢٦ ${site.legal}`}</p>
          <p className="flex items-center gap-3">
            <span>{en ? 'Saudi Arabia · Scope by matter' : 'نطاق العمل بحسب الاختصاص'}</span>
            <span className="h-3 w-px bg-paper/20" />
            <span>{en ? 'Meetings by prior arrangement' : site.hours}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
