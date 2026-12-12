import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow mb-5">خطأ ٤٠٤</p>
      <h1 className="h1 mb-5">الصفحة غير موجودة.</h1>
      <p className="lede max-w-xl mb-8">
        قد يكون الرابط قديمًا أو مكتوبًا بشكل غير صحيح. يمكنك العودة إلى الرئيسية أو استعراض مجالات العمل.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">الرئيسية</Link>
        <Link href="/practices" className="btn-ghost">مجالات العمل</Link>
        <Link href="/contact" className="btn-ghost">تواصل</Link>
      </div>
    </section>
  );
}
