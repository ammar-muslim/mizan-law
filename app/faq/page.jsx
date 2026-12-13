import Link from 'next/link';
import { faqs } from '../../lib/faq';
import Reveal from '../../components/Reveal';

export const metadata = { title: 'أسئلة شائعة' };

export default function Faq() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Straight Answers</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">أسئلة تُسأل<br />قبل التوقيع.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">الأتعاب، ومدة الرد، وحدود ما نقبله. عشر إجابات مختصرة بدل اجتماع تعريفي طويل.</p>
          </div>
        </div>
      </section>
      <section className="shell mt-14">
        <div className="border-t border-ink/20">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <details className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                  <span className="h4 max-w-3xl">{f.q}</span>
                  <span className="mt-1 shrink-0 text-copper2 transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="body max-w-3xl pb-7">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <p className="h3">سؤالك غير موجود؟</p>
          <Link href="/contact" className="btn-solid">اكتبه لنا</Link>
        </div>
      </section>
    </>
  );
}
