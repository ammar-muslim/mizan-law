import Link from 'next/link';
import { practices, sectors } from '../../lib/practices';
import PracticeIndex from '../../components/PracticeIndex';
import Contents from '../../components/Contents';
import Reveal from '../../components/Reveal';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'مجالات العمل' , alternates: { canonical:'https://ammar-muslim.github.io/mizan-law/practices/',languages:{ar:'https://ammar-muslim.github.io/mizan-law/practices/',en:'https://ammar-muslim.github.io/mizan-law/en/practices/'} } };

export default function Practices() {
  return (
    <>
      <section className="shell pt-12 lg:pt-16 pb-0" style={{ paddingBottom: 0 }}>
        <p className="label">Index of Practice</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="h1">المجالات</h1>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">ثمانية مجالات قانونية، يُحدد نطاق كل منها بحسب المسألة. إذا لم تجد مسألتك، اكتب وصفًا أوليًا لنراجع مدى ملاءمتها.</p>
          </div>
        </div>
        <div className="mt-10">
          <Contents items={[{ id: 'index', label: 'الفهرس' }, { id: 'sectors', label: 'القطاعات' }, { id: 'how', label: 'كيف نعمل' }]} />
        </div>
      </section>

      <section id="index" className="shell mt-10 scroll-mt-24" style={{ paddingTop: 0 }}>
        <PracticeIndex />
      </section>

      <section id="sectors" className="mt-24 border-y border-ink/15 bg-white/40 scroll-mt-24">
        <div className="shell py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="label mb-4">Sectors</p>
              <h2 className="h2">القطاعات</h2>
              <p className="body mt-4 max-w-sm">الخبرة القطاعية تغيّر صياغة السؤال؛ لذلك يراعي العمل المصطلحات التجارية إلى جانب الجوانب القانونية.</p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {sectors.map((s, i) => (
                  <Reveal key={s.t} delay={i * 60}>
                    <div className="border-t border-ink/20 pt-4">
                      <p className="display text-[18px]">{s.t}</p>
                      <p className="small mt-1.5">{s.d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="shell mt-20 scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label mb-4">Method</p>
            <h2 className="h2">كيف نعمل</h2>
          </div>
          <div className="lg:col-span-8">
            <ol className="grid gap-px bg-ink/15 sm:grid-cols-2">
              {[
                ['جلسة نطاق', 'نحدد المسألة والقرار المطلوب والوقت المتاح.'],
                ['قراءة الملف', 'الوقائع والوثائق، وما ينقص من مستندات.'],
                ['خيارات ومخاطر', 'مذكرة قصيرة: خيارات، كلفة، أثر.'],
                ['تنفيذ ومتابعة', 'صياغة أو ترافع أو تفاوض، مع تحديث دوري.'],
              ].map(([t, d], i) => (
                <li key={t} className="bg-paper p-7">
                  <span className="num text-[13px]">٠{i + 1}</span>
                  <p className="h4 mt-3">{t}</p>
                  <p className="small mt-1.5">{d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="btn-solid">اطلب استشارة</Link>
              <WhatsApp variant="inline" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
