import Link from 'next/link';
import { site } from '../../lib/site';
import { timeline } from '../../lib/data';
import Contents from '../../components/Contents';
import Reveal from '../../components/Reveal';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'عن المكتب' };

export default function About() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">The Firm</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="h1 text-[clamp(2rem,4.3vw,3.7rem)] leading-[1.42]">
              <span className="block">مكتب صغير بما يكفي</span>
              <span className="block">ليعرف ملفك، وكبير بما يكفي</span>
              <span className="block text-copper">ليحمله.</span>
            </h1>
          </div>
        </div>
        <div className="mt-10">
          <Contents items={[{ id: 'story', label: 'الحكاية' }, { id: 'method', label: 'المنهج' }, { id: 'timeline', label: 'التاريخ' }, { id: 'offices', label: 'المكاتب' }]} />
        </div>
      </section>

      <section id="story" className="shell mt-14 scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="prose max-w-[62ch]">
              <p>تأسس المكتب عام {site.founded} على فكرة واحدة: أن العميل لا يشتري صفحات من نصوص الأنظمة، بل يشتري قرارًا يمكن الدفاع عنه أمام مجلس إدارة أو محكمة أو جهة تنظيمية.</p>
              <p>لذلك يبدأ كل تكليف بجلسة نطاق: ما المسألة، وما القرار المطلوب، وما الوقت المتاح، وما الكلفة. نخرج من الجلسة بورقة واحدة تحدد ذلك، ويُسند التكليف إلى محامٍ مسؤول يعرفه بالاسم حتى النهاية.</p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-ink/20 pt-4">
              <p className="label mb-2">Branches</p>
              <p className="display text-[19px]">الرياض · جدة · دبي</p>
              <p className="small mt-2">{site.hours}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="method" className="mt-24 border-y border-ink/15 bg-white/40 scroll-mt-24">
        <div className="shell py-16">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="label mb-4">Method</p>
              <h2 className="h2">كيف نعمل</h2>
              <p className="body mt-4 max-w-sm">أربع خطوات نعلنها في كل تكليف، ونلتزم بها حتى لو تغيّرت الظروف.</p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-px bg-ink/15 sm:grid-cols-2">
                {[
                  ['جلسة نطاق', 'نحدد المسألة والقرار المطلوب والوقت والكلفة في ورقة واحدة.'],
                  ['قراءة الملف', 'الوقائع والوثائق أولًا، ثم تحديد ما ينقص من مستندات.'],
                  ['مذكرة خيارات', 'خيارات، وأثر كل خيار، وتوصية واضحة مع أساسها.'],
                  ['تنفيذ ومتابعة', 'صياغة أو ترافع أو تفاوض، مع تحديث دوري للمستجدات.'],
                ].map(([t, d], i) => (
                  <div key={t} className="bg-paper p-7">
                    <span className="num text-[13px]">٠{i + 1}</span>
                    <p className="h4 mt-3">{t}</p>
                    <p className="small mt-1.5">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="timeline" className="shell mt-20 scroll-mt-24">
        <p className="label mb-6">History</p>
        <div className="border-t border-ink/20">
          {timeline.map((t, i) => (
            <Reveal key={t.y} delay={i * 60}>
              <div className="grid items-baseline gap-x-10 gap-y-2 border-b border-ink/15 py-7 sm:grid-cols-12">
                <span className="num text-[20px] sm:col-span-2">{t.y}</span>
                <span className="display text-[19px] sm:col-span-4">{t.t}</span>
                <span className="text-[13.5px] leading-[1.9] text-ink/72 sm:col-span-6">{t.d}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="offices" className="shell mt-20 scroll-mt-24">
        <p className="label mb-6">Offices</p>
        <div className="grid gap-10 border-t border-ink/20 pt-8 lg:grid-cols-3">
          {site.offices.map((o) => (
            <div key={o.city}>
              <p className="label mb-2">{o.en}</p>
              <p className="display text-[22px]">{o.city}</p>
              <p className="small mt-2">{o.line}</p>
              <p className="mt-1 text-[12px] text-ink/55">{o.note}</p>
              <p className="mt-2 text-[12.5px] text-ink/68" dir="ltr">{o.tel}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Link href="/contact" className="btn-solid">تواصل مع المكتب</Link>
          <WhatsApp variant="inline" />
        </div>
      </section>
    </>
  );
}
