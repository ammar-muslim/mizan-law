import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="shell flex min-h-[62vh] flex-col justify-center py-24">
      <p className="label mb-6">404 — Not Found</p>
      <h1 className="h1 max-w-[18ch]">هذه الصفحة غير موجودة.</h1>
      <p className="body mt-6 max-w-lg">قد يكون الرابط قديمًا أو مكتوبًا بشكل غير صحيح. يمكنك العودة إلى الرئيسية أو استعراض فهرس المجالات.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn-solid">الرئيسية</Link>
        <Link href="/practices" className="btn-line">فهرس المجالات</Link>
      </div>
    </section>
  );
}
