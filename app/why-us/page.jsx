import Link from 'next/link';
import { site } from '../../lib/site';
import Reveal from '../../components/Reveal';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'لماذا نحن' };

const reasons = [
  { t: 'محامٍ مسؤول واحد', d: 'كل تكليف يُسند إلى محامٍ بالاسم يبقى معه حتى الإقفال. لا يتحول ملفك بين أيدٍ كلما تغيّرت الجداول.' },
  { t: 'كلفة مكتوبة قبل البدء', d: 'أتعاب ثابتة أو سعر ساعة معتمد، تُكتب في ورقة النطاق قبل أول ساعة عمل. أي عمل إضافي يحتاج موافقة قبل تنفيذه.' },
  { t: 'مذكرة تُقرأ مرة واحدة', d: 'الخيارات وأثرها والتوصية في صفحة أو اثنتين. الرأي الطويل ليس علامة عمق، بل علامة على أن أحدًا لم يقرر.' },
  { t: 'ثلاثة مكاتب، فريق واحد', d: 'الرياض وجدة ودبي تعمل على نفس المعايير ونفس نموذج المراجعة. الملف ينتقل بين المكاتب دون أن يفقد سياقه.' },
  { t: 'عمل بالعربية والإنجليزية', d: 'المراسلات والمذكرات والعقود تُكتب بلغة الطرف الذي سيقرأها، مع نسخة واحدة معتمدة عند التوقيع.' },
  { t: 'استقلال عن نتيجة الملف', d: 'لا نقبل أتعابًا مقابل حصة في نشاط العميل، ولا نضمن نتيجة. الرأي الذي تشتريه هو الرأي الذي نراه.' },
];

export default function WhyUs() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Why Us</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">ما نلتزم به<br />قبل أي شيء آخر.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">ست نقاط نضعها في ورقة النطاق، ويستطيع العميل محاسبتنا عليها في نهاية كل تكليف.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-14">
        <div className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.t} delay={i * 60}>
              <div className="lift h-full bg-paper p-7">
                <p className="num text-[13px] text-copper2">{['٠١', '٠٢', '٠٣', '٠٤', '٠٥', '٠٦'][i]}</p>
                <h2 className="h4 mt-4">{r.t}</h2>
                <p className="body mt-3">{r.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-20">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-6">
          <div>
            <p className="label mb-4">Offices</p>
            <h2 className="h2">ثلاثة مكاتب</h2>
          </div>
          <p className="max-w-[22rem] text-[13px] leading-[2] text-ink/65">ساعات العمل واحدة في المكاتب الثلاثة. المواعيد تُحجز مسبقًا، والزيارة بلا موعد قد تنتظر.</p>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          {site.offices.map((o, i) => (
            <Reveal key={o.city} delay={i * 80}>
              <div className="border-t border-ink/20 pt-5">
                <p className="label mb-2">{o.en}</p>
                <p className="display text-[24px]">{o.city}</p>
                <p className="mt-1 text-[12px] text-ink/55">{o.note}</p>
                <p className="small mt-4">{o.line}</p>
                <p className="small mt-1">{site.hours}</p>
                <p className="num mt-3 text-[12px] text-ink/60">{o.coords}</p>
                <a href={o.map} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-[12.5px] text-copper hover:underline">عرض الموقع على الخريطة ←</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-20 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-ink/20 p-8 lg:p-10">
          <div>
            <p className="label mb-2">Start</p>
            <p className="h3">اسأل عن التزام واحد منها، وسنوضح كيف نقيسه.</p>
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
