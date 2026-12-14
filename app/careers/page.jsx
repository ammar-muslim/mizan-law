import Link from 'next/link';
export const metadata = { title: 'الوظائف' };

export default function Careers() {
  return (
    <>
      <section className="shell pt-12 lg:pt-16">
        <p className="label">Careers</p>
        <h1 className="h1 mt-8">فرص العمل<br />عند اعتمادها.</h1>
        <p className="lede mt-6 max-w-2xl">
          لا توجد وظائف أو برامج تدريب معلنة في هذه النسخة التجريبية. ستُنشر الفرص هنا بعد اعتمادها، مع المسمى والموقع والمتطلبات وآلية التقديم.
        </p>
      </section>
      <section className="shell mt-12 mb-12">
        <div className="mizan-demo-notice">
          <span>بيانات تجريبية</span>
          <h2 className="h3 mt-3">لا توجد شواغر معتمدة حاليًا.</h2>
          <p className="body mt-3">لن نعرض وظائف أو شروط توظيف أو مزايا عمل غير مؤكدة. يمكن إضافة هذه الصفحة عند توفر فرص فعلية.</p>
          <Link href="/contact" className="btn-line mt-6">تواصل مع المكتب</Link>
        </div>
      </section>
    </>
  );
}
