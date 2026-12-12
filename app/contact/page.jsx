import ContactForm from '../../components/ContactForm';
import { site } from '../../lib/site';

export const metadata = { title: 'تواصل' };

export default function Contact() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">تواصل</p>
          <h1 className="h1 max-w-3xl mb-6">اكتب المسألة في ثلاث جمل.</h1>
          <p className="lede max-w-2xl">
            لا نحتاج ملفًا كاملًا في البداية. نحتاج ما يكفي لنعرف إن كان هذا المكان الصحيح لمسألتك.
          </p>
        </div>
      </section>
      <section className="wrap grid gap-14 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <div className="lg:col-span-5">
          <div className="border border-ink/10 p-7">
            <h2 className="mb-5 font-display text-xl">بيانات المكتب</h2>
            <ul className="space-y-4 text-[13.5px] text-slate2">
              <li>
                <p className="mb-1 text-[11px] tracking-[0.16em] text-bronze">الهاتف</p>
                <p dir="ltr" className="text-right text-ink">{site.phone}</p>
              </li>
              <li>
                <p className="mb-1 text-[11px] tracking-[0.16em] text-bronze">البريد</p>
                <p className="text-ink">{site.email}</p>
              </li>
              <li>
                <p className="mb-1 text-[11px] tracking-[0.16em] text-bronze">ساعات العمل</p>
                <p className="text-ink">{site.hours}</p>
              </li>
              <li>
                <p className="mb-1 text-[11px] tracking-[0.16em] text-bronze">الترخيص</p>
                <p className="text-ink">يُضاف رقم ترخيص المنشأة وبيانات القيد عند التسليم.</p>
              </li>
            </ul>
          </div>
          <div className="mt-6 grid gap-px bg-ink/10">
            {site.offices.map((o) => (
              <div key={o.city} className="bg-ivory p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-base">{o.city}</span>
                  <span className="tag">{o.note}</span>
                </div>
                <p className="mt-1 text-[12.5px] text-slate2">{o.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white/40">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">أسئلة</p>
            <h2 className="h2">قبل أن تبدأ.</h2>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {[
                { q: 'كيف تُحدد الأتعاب؟', a: 'بعد جلسة النطاق نرسل ورقة واحدة: العمل المطلوب، المدة، والسعر (مبلغ ثابت أو مراحل). لا يبدأ العمل قبل موافقتك.' },
                { q: 'كم يستغرق الرد؟', a: 'على الأسئلة الجوهرية: يوم عمل واحد. على التسليمات: حسب المدة المكتوبة في ورقة النطاق.' },
                { q: 'هل تعملون مع عملاء خارج المدينة؟', a: 'نعم، عن بعد، مع اجتماعات مرئية ومستندات إلكترونية، وحضور عند الحاجة.' },
                { q: 'هل تقبلون ملفات الأفراد؟', a: 'نعم في العقود والإيجارات والتركات. القضايا الجنائية تُحال إلى زميل متخصص.' },
              ].map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 marker:content-none">
                    <span className="font-display text-lg">{f.q}</span>
                    <span className="text-bronze transition group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-[2] text-slate2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
