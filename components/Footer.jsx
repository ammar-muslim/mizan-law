import Link from 'next/link';
import { site } from '../lib/site';
import { practices } from '../lib/practices';
import { Mark } from './Logo';

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-ink/15 bg-ink text-paper">
      <div className="shell grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 text-copper"><Mark size={34} /><p className="display text-[32px] leading-none text-paper">{site.name}</p></div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.24em] text-paper/40">Mizan &amp; Partners · Since {site.founded}</p>
          <p className="mt-6 max-w-xs text-[13.5px] leading-[2] text-paper/55">
            {site.legal}. نعمل مع الشركات والمستثمرين والجهات الحكومية في المعاملات والمنازعات والامتثال.
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-copper">المجالات</p>
          <ul className="space-y-2.5 text-[13.5px] text-paper/60">
            {practices.slice(0, 6).map((p) => (
              <li key={p.slug}><Link href={`/practices/${p.slug}`} className="transition-colors hover:text-copper">{p.title}</Link></li>
            ))}
            <li><Link href="/practices" className="text-copper">الفهرس الكامل</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-copper">المكاتب</p>
          <ul className="space-y-4 text-[13px] text-paper/55">
            {site.offices.map((o) => (
              <li key={o.city}>
                <span className="block text-paper/85">{o.city}</span>
                {o.line}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-copper">تواصل</p>
          <ul className="space-y-3 text-[13px] text-paper/55">
            <li dir="ltr" className="text-right">{site.phone}</li>
            <li>{site.email}</li>
            <li><Link href="/contact" className="text-copper">نموذج التواصل</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="shell flex flex-col gap-3 pb-10 pt-5 text-[11px] sm:py-5 text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© ٢٠٢٦ {site.legal}</p>
          <p className="flex items-center gap-3">
            <span className="border border-paper/25 px-2 py-0.5 text-paper/60">نموذج تصميمي</span>
            <span>موقع تجريبي لأغراض العرض، ولا يمثل مكتب محاماة قائمًا.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
