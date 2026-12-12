import Link from 'next/link';
import { site } from '../lib/site';
import { practices } from '../lib/data';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-ink text-ivory/70">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center border border-bronze/50">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A8834F" strokeWidth="1.3">
                <path d="M12 3v18M5 7h14M7 7l-3 6h6L7 7zM17 7l-3 6h6l-3-6z" />
              </svg>
            </span>
            <span className="font-display text-lg text-ivory">{site.name}</span>
          </div>
          <p className="max-w-sm text-[13.5px] leading-[1.9] text-ivory/55">
            {site.legal}. نعمل مع الشركات والمستثمرين والجهات الحكومية في المعاملات والمنازعات والامتثال.
          </p>
        </div>
        <div className="md:col-span-3">
          <h4 className="mb-4 text-[11px] text-bronze">مجالات العمل</h4>
          <ul className="space-y-2 text-[13.5px]">
            {practices.slice(0, 6).map((p) => (
              <li key={p.slug}><Link href={`/practices/${p.slug}`} className="hover:text-bronze">{p.title}</Link></li>
            ))}
            <li><Link href="/practices" className="text-bronze hover:text-ivory">كل المجالات</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h4 className="mb-4 text-[11px] text-bronze">المكاتب</h4>
          <ul className="space-y-3 text-[13.5px] text-ivory/55">
            {site.offices.map((o) => (
              <li key={o.city}><span className="text-ivory/85">{o.city}</span> — {o.line}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h4 className="mb-4 text-[11px] text-bronze">تواصل</h4>
          <ul className="space-y-2 text-[13.5px] text-ivory/55">
            <li dir="ltr" className="text-right">{site.phone}</li>
            <li>{site.email}</li>
            <li><Link href="/contact" className="text-bronze hover:text-ivory">نموذج التواصل</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="wrap flex flex-col gap-2 py-5 text-[11.5px] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© ٢٠٢٦ {site.legal}. جميع الحقوق محفوظة.</p>
          <p className="flex items-center gap-3">
            <span className="border border-ivory/20 px-2 py-0.5 text-ivory/60">نموذج تصميمي</span>
            <span>موقع تجريبي لأغراض العرض، ولا يمثل مكتب محاماة قائمًا.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
