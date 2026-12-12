import Link from 'next/link';
import { BASE, site } from '../../lib/site';

export const metadata = { title: 'عن المكتب' };

export default function About() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">عن المكتب</p>
          <h1 className="h1 max-w-3xl">مكتب صغير بما يكفي ليعرف ملفك، وكبير بما يكفي ليحمله.</h1>
        </div>
      </section>

      <section className="wrap grid gap-14 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="prose-ar max-w-2xl">
            <p>
              تأسس المكتب على فكرة واحدة: أن العميل لا يشتري صفحات من نصوص الأنظمة، بل يشتري قرارًا
              يمكن الدفاع عنه أمام مجلس إدارة أو محكمة أو جهة تنظيمية.
            </p>
            <p>
              لذلك يبدأ كل تكليف بجلسة نطاق: ما المسألة، وما القرار المطلوب، وما الوقت المتاح، وما
              التكلفة. نخرج من الجلسة بورقة واحدة تحدد ذلك، ويُسند التكليف إلى محامٍ مسؤول يعرفه
              بالاسم حتى النهاية.
            </p>
            <h2>كيف نعمل</h2>
            <p>
              نقرأ الوقائع والوثائق أولًا، ثم نحدد الخيارات ومخاطر كل خيار، ثم نوصي. لا نبدأ بالدعوى
              إلا إذا كانت هي الطريق الأقل تكلفة، ونقول ذلك صريحًا حين لا تكون.
            </p>
            <p>
              في المنازعات، نضع تقييمًا أوليًا مكتوبًا قبل الجلسة الأولى: ما يمكن استعادته، وما تكلفة
              الوصول إليه، وما البديل بالتسوية. هذا التقييم يُحدَّث كلما تغيرت الوقائع.
            </p>
            <h2>اللغات والترخيص</h2>
            <p>
              نعمل بالعربية والإنجليزية. جميع المحامين المرافعين في المكتب مقيّدون في جدول المحامين
              المشتغلين، ومستشارونا يعملون تحت مسؤولية المكتب. رقم الترخيص وبيانات القيد تُضاف في
              صفحة التواصل عند التسليم.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="mb-8 overflow-hidden border border-ink/10">
            <img src={`${BASE}/images/detail-library.jpg`} alt="مكتبة المكتب" className="h-full w-full object-cover" />
          </div>
          <div className="border border-ink/10 p-7">
            <h3 className="mb-4 font-display text-lg">المكاتب</h3>
            <ul className="space-y-4">
              {site.offices.map((o) => (
                <li key={o.city} className="border-b border-ink/5 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base">{o.city}</span>
                    <span className="tag">{o.note}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-slate2">{o.line}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-ink/10 pt-5 text-[13px] text-slate2">
              <p>{site.hours}</p>
              <p dir="ltr" className="mt-1 text-right">{site.phone}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white/40">
        <div className="wrap py-16">
          <h2 className="h2 mb-10">أربعة التزامات نكتبها في كل تكليف</h2>
          <div className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: 'نطاق مكتوب', d: 'ما نعمله وما لا نعمله، قبل البدء.' },
              { t: 'محامٍ مسؤول', d: 'اسم واحد يعرف الملف ويجيب.' },
              { t: 'تقييم صريح', d: 'الخيارات ومخاطرها، لا توصية واحدة.' },
              { t: 'تحديث دوري', d: 'المستجدات الجوهرية تصلك دون سؤال.' },
            ].map((x) => (
              <div key={x.t} className="bg-ivory p-7">
                <h3 className="mb-2 font-display text-lg">{x.t}</h3>
                <p className="text-[13px] leading-[1.9] text-slate2">{x.d}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" className="btn-primary mt-10">تحدث مع المكتب</Link>
        </div>
      </section>
    </>
  );
}
