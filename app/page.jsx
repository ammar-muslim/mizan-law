import Link from 'next/link';
import { BASE, site } from '../lib/site';
import { practices, sectors, team, articles, stats } from '../lib/data';
import QuickFind from '../components/QuickFind';

export default function Home() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-6">شركة محاماة سعودية · الرياض · جدة · دبي</p>
            <h1 className="h1 mb-6">
              مشورة قانونية تُبنى على فهم السوق،<br />
              <span className="text-bronze">لا على حفظ النصوص.</span>
            </h1>
            <p className="lede max-w-xl">
              نعمل مع مجالس الإدارة والمساهمين والمستثمرين على المعاملات والمنازعات والامتثال.
              نبدأ بالسؤال الذي يهم: ما القرار الذي ستتخذه، وما الذي يترتب عليه؟
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">اطلب استشارة</Link>
              <Link href="/practices" className="btn-ghost">مجالات العمل</Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/3] w-full overflow-hidden bg-ivory2">
                <img src={`${BASE}/images/hero-office.jpg`} alt="مكتب المحاماة" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 start-6 hidden max-w-[260px] border border-ink/10 bg-ivory p-5 sm:block">
                <p className="font-display text-lg leading-snug">«الرأي الجيد يقول لك ما لا تريد سماعه، قبل أن تدفع ثمنه.»</p>
                <p className="mt-3 text-[11.5px] tracking-[0.14em] text-slate2">منهج العمل في المكتب</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-white/40">
        <div className="wrap py-6">
          <QuickFind />
        </div>
      </section>

      <section className="border-b border-ink/10">
        <div className="wrap grid grid-cols-2 divide-ink/10 md:grid-cols-4 md:divide-x md:divide-x-reverse">
          {stats.map((s) => (
            <div key={s.v} className="px-2 py-8 text-center md:py-10">
              <div className="num font-display text-3xl text-bronze">{s.k}</div>
              <div className="mt-1 text-[12px] tracking-wide text-slate2">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap grid gap-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5">عن المكتب</p>
          <h2 className="h2 mb-6">فريق واحد يتحدث بلغة القرار، لا بلغة النص فقط.</h2>
          <p className="body-p mb-4">
            نتعامل مع المسألة القانونية كجزء من قرار تجاري: نراجع الوقائع والوثائق، نحدد الخيارات،
            ونكتب ما يترتب على كل خيار قبل أن نوصي بواحد.
          </p>
          <p className="body-p">
            نعمل بالعربية والإنجليزية، ونرافق التكليف من الصياغة الأولى حتى التنفيذ، مع محامٍ مسؤول
            يعرف ملفك من الداخل.
          </p>
          <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm text-bronze hover:gap-3 transition-all">
            تعرّف على منهج العمل <span aria-hidden>←</span>
          </Link>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
            {[
              { t: 'استقلال في التقييم', d: 'نقول رأينا كما نراه قانونًا، ونوضح أساسه.' },
              { t: 'وضوح في النطاق', d: 'كل تكليف له نطاق مكتوب ومسؤول محدد ومدة.' },
              { t: 'سرية بلا استثناء', d: 'لا نناقش ملف عميل خارج فريق التكليف.' },
              { t: 'تنفيذ لا ينتظر', d: 'نبلغ المستجدات الجوهرية دون أن تسأل.' },
            ].map((v) => (
              <div key={v.t} className="bg-ivory p-7">
                <h3 className="mb-2 font-display text-lg">{v.t}</h3>
                <p className="text-[13.5px] leading-[1.9] text-slate2">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/40">
        <div className="wrap py-20">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-4">مجالات العمل</p>
              <h2 className="h2">اثنا عشر مجالًا، وفريق واحد يقرأ الملف كاملًا.</h2>
            </div>
            <Link href="/practices" className="text-sm text-bronze hover:underline">كل المجالات ←</Link>
          </div>
          <div className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {practices.map((p, i) => (
              <Link key={p.slug} href={`/practices/${p.slug}`} className="group bg-ivory p-7 transition hover:bg-white">
                <div className="mb-6 flex items-center justify-between">
                  <span className="num text-[11px] tracking-[0.2em] text-bronze">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[11px] text-ink/40">{p.group}</span>
                </div>
                <h3 className="mb-2 font-display text-xl group-hover:text-bronze">{p.title}</h3>
                <p className="text-[13px] leading-[1.9] text-slate2">{p.excerpt}</p>
                <span className="mt-5 inline-block text-[12px] text-bronze opacity-0 transition group-hover:opacity-100">تفاصيل المجال ←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="wrap py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-4 text-bronze">القطاعات</p>
              <h2 className="h2 mb-5 text-ivory">نعرف القطاع قبل أن نقرأ العقد.</h2>
              <p className="text-[14px] leading-[1.9] text-ivory/60">
                الخبرة القطاعية تغيّر صياغة السؤال. لذلك نعمل بفريق يعرف المصطلح التجاري، لا القانوني فقط.
              </p>
            </div>
            <div className="grid gap-px bg-ivory/10 sm:grid-cols-2 lg:col-span-8">
              {sectors.map((s) => (
                <div key={s.title} className="bg-ink p-6">
                  <h3 className="mb-1.5 font-display text-lg text-ivory">{s.title}</h3>
                  <p className="text-[12.5px] leading-[1.85] text-ivory/55">{s.line}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-4">الفريق</p>
            <h2 className="h2">من يعمل على ملفك، تعرفه بالاسم.</h2>
          </div>
          <Link href="/team" className="text-sm text-bronze hover:underline">كل المحامين ←</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.slice(0, 4).map((m) => (
            <Link key={m.slug} href={`/team/${m.slug}`} className="group">
              <div className="mb-4 grid aspect-[4/5] place-items-center border border-ink/10 bg-ivory2 transition group-hover:border-bronze/60">
                <span className="font-display text-4xl text-ink/40">{m.initials}</span>
              </div>
              <h3 className="font-display text-lg group-hover:text-bronze">{m.name}</h3>
              <p className="text-[12.5px] text-slate2">{m.role} · {m.practice}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white/40">
        <div className="wrap py-20">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-4">مقالات</p>
              <h2 className="h2">ما نكتبه، نكتبه لأننا نراه في الملفات.</h2>
            </div>
            <Link href="/insights" className="text-sm text-bronze hover:underline">كل المقالات ←</Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {articles.map((x) => (
              <Link key={x.slug} href={`/insights/${x.slug}`} className="group border-t border-ink/20 pt-6">
                <div className="mb-3 flex items-center gap-3 text-[11px] text-slate2">
                  <span>{x.date}</span><span className="text-ink/20">·</span><span>{x.minutes} دقائق قراءة</span>
                </div>
                <h3 className="mb-3 font-display text-xl leading-snug group-hover:text-bronze">{x.title}</h3>
                <p className="text-[13px] leading-[1.9] text-slate2">{x.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="flex flex-col items-start justify-between gap-8 border border-ink/15 bg-ivory p-10 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="h2 mb-3">ابدأ بسؤال، لا بملف كامل.</h2>
            <p className="max-w-xl text-[14px] leading-[1.9] text-slate2">
              أخبرنا بالمسألة في ثلاث جمل. سنخبرك إن كانت تحتاج محاميًا، أو تحتاج قرارًا إداريًا فقط.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">نموذج التواصل</Link>
            <a href={`tel:${site.phone}`} className="btn-ghost" dir="ltr">{site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
