import Link from 'next/link';
import { cases, testimonials } from '../../lib/cases';
import Reveal from '../../components/Reveal';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'دراسات حالة' };

export default function Cases() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Closed Files</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="h1">ثلاثة ملفات<br />كما أُغلقت.</h1>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">ثلاث دراسات مختصرة: نوع النزاع، وحجمه، ومدته، والنتيجة. بدون أسماء عملاء، وبدون تفاصيل تُعرّف بأي طرف.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-14">
        <div className="border-t border-ink/20">
          {cases.map((c, i) => (
            <Reveal key={c.n} delay={i * 60}>
              <article className="grid gap-x-10 gap-y-6 border-b border-ink/15 py-12 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <p className="num text-[15px]">{c.n}</p>
                  <p className="mt-4 text-[12.5px] text-ink/70">{c.sector}</p>
                </div>
                <div className="lg:col-span-6">
                  <h2 className="h3 max-w-xl">{c.type}</h2>
                  <ul className="mt-5 space-y-3">
                    {c.facts.map((f) => (
                      <li key={f} className="flex gap-3 text-[14.5px] leading-[1.95] text-ink/80">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper2" aria-hidden />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="body mt-6 max-w-2xl">{c.outcome}</p>
                </div>
                <div className="lg:col-span-3">
                  <dl className="space-y-4 border-s border-ink/15 ps-5 text-[12.5px]">
                    <div>
                      <dt className="text-[11px] text-ink/60">الحجم</dt>
                      <dd className="mt-1 text-ink/85">{c.size}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-ink/60">المدة</dt>
                      <dd className="mt-1 text-ink/85">{c.span}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-ink/60">النتيجة</dt>
                      <dd className="mt-1 text-ink/85">{c.metric}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label">In Their Words</p>
            <h2 className="h2 mt-5">آراء عملاء<br />بدون أسماء.</h2>
            <p className="small mt-5 max-w-xs">نشرها بإذن أصحابها، بالقطاع والدور فقط.</p>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.quote} className="flex flex-col justify-between gap-6 bg-paper p-7">
                  <blockquote className="text-[14.5px] leading-[2] text-ink/85">«{t.quote}»</blockquote>
                  <figcaption className="text-[11.5px] text-ink/65">
                    <span className="block text-ink/85">{t.role}</span>
                    {t.sector}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-24 border-t border-ink/15 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="h3 max-w-xl">ملفك القادم يبدأ بجلسة نطاق واحدة.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn-solid">اطلب استشارة</Link>
            <WhatsApp variant="inline" />
          </div>
        </div>
      </section>
    </>
  );
}
