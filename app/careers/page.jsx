import Link from 'next/link';
import { site } from '../../lib/site';
import Reveal from '../../components/Reveal';

export const metadata = { title: 'الوظائف' };

const roles = [
  { t: 'محامٍ — تحكيم وإنشاءات', place: 'الرياض', type: 'دوام كامل', need: '٣–٦ سنوات في منازعات الإنشاءات أو التحكيم التجاري، وإجادة الإنجليزية كتابةً.' },
  { t: 'محامٍ أول — شركات وصفقات', place: 'الرياض / دبي', type: 'دوام كامل', need: '٦ سنوات أو أكثر في صفقات الاندماج والاستحواذ، وخبرة في الفحص النافي للجهالة.' },
  { t: 'متدرب — برنامج ١٢ شهرًا', place: 'الرياض', type: 'تدريب مدفوع', need: 'خريج أنظمة أو شريعة، دفعة ٢٠٢٥ أو ٢٠٢٦، ومعدل جيد.' },
  { t: 'سكرتير تنفيذي — فريق التقاضي', place: 'جدة', type: 'دوام كامل', need: 'خبرة سنتين في إدارة ملفات وجدولة جلسات، ودقة في المواعيد.' },
];

export default function Careers() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Join Us</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">نبني مكتبًا<br />يتعلّم بسرعة.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">محامٍ مسؤول عن كل ملف من أوله لآخره، وتدريب مكتوب لا شفهي، ووقت محمي للقراءة والكتابة. لا نوظّف لملء مقعد.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-14">
        <div className="grid gap-px bg-ink/15 sm:grid-cols-3">
          {[['١٢', 'شهرًا: مدة برنامج التدريب'], ['٤', 'ساعات أسبوعيًا وقت قراءة محمي'], ['٢٤', 'ساعة: أقصى انتظار لمراجعة العمل']].map(([k, l]) => (
            <div key={l} className="bg-paper p-7">
              <p className="num text-[30px] leading-none">{k}</p>
              <p className="mt-3 text-[12.5px] text-ink/70">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-16">
        <p className="label mb-6">Open Roles</p>
        <div className="border-t border-ink/20">
          {roles.map((r, i) => (
            <Reveal key={r.t} delay={i * 50}>
              <div className="grid gap-x-10 gap-y-3 border-b border-ink/15 py-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2 className="h3">{r.t}</h2>
                  <p className="mt-2 text-[12px] text-ink/65">{r.place} · {r.type}</p>
                </div>
                <p className="body lg:col-span-5">{r.need}</p>
                <div className="lg:col-span-2 lg:text-end">
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent('تقديم على: ' + r.t)}`} className="btn-line">تقديم</a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-16 border-t border-ink/15 pt-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5"><h2 className="h2">كيف نختار؟</h2></div>
          <div className="lg:col-span-7 space-y-4">
            <p className="body">ثلاث خطوات فقط: مراجعة السيرة والكتابة، مقابلة مع شريك، ثم تكليف مدفوع قصير يُكتب فيه رأي قانوني من صفحتين. لا اختبارات ذكاء ولا مقابلات خمس.</p>
            <p className="body">نرد على كل طلب، بما في ذلك الاعتذار. من يقدّم لا ينتظر بلا جواب.</p>
            <p className="small">أرسل السيرة وكتابة قانونية قصيرة إلى <span dir="ltr">{site.email}</span> مع اسم الوظيفة في العنوان.</p>
          </div>
        </div>
      </section>
    </>
  );
}
