import Link from 'next/link';
import LawyerFinder from '../../components/LawyerFinder';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'ابحث عن محامٍ' };

export default function Lawyers() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Find a Lawyer</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">ابحث عن محامٍ<br />بالمجال والمكتب.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">اختر المجال والمكتب واللغة، وسترى الشريك المسؤول. إن لم تجد، اكتب لنا ونوجّهك إلى المحامي الذي يعرف الملف.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-12">
        <LawyerFinder />
      </section>

      <section className="shell mt-16">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-ink/20 p-8">
          <div>
            <p className="label mb-2">Not sure</p>
            <p className="h3">لا تعرف المجال؟ اكتب المسألة كما هي.</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn-solid">تواصل معنا</Link>
            <WhatsApp variant="inline" />
          </div>
        </div>
      </section>
    </>
  );
}
