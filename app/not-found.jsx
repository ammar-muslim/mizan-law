import Link from 'next/link';
import { practices } from '../lib/practices';

export default function NotFound() {
  return (
    <section className="shell flex min-h-[52vh] flex-col justify-center py-16 lg:py-20">
      <p className="label mb-6">404 — Not Found</p>
      <h1 className="h1 max-w-[18ch]">هذه الصفحة غير موجودة.</h1>
      <p className="body mt-6 max-w-lg">قد يكون الرابط قديمًا أو مكتوبًا بشكل غير صحيح. يمكنك العودة إلى الرئيسية أو البدء من أحد المجالات.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn-solid">الرئيسية</Link>
        <Link href="/practices" className="btn-line">فهرس المجالات</Link>
      </div>
      <ul className="mt-12 grid max-w-2xl gap-x-8 gap-y-3 border-t border-ink/15 pt-8 sm:grid-cols-2">
        {practices.slice(0, 4).map((p) => (
          <li key={p.slug}>
            <Link href={`/practices/${p.slug}`} className="text-[14px] text-ink/80 transition-colors hover:text-copper2">{p.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
