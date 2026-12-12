import Link from 'next/link';
import { practices, team, articles } from '../../../lib/data';
import { site } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return practices.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = practices.find((x) => x.slug === slug);
  return { title: p ? p.title : 'مجال' };
}

export default async function Practice({ params }) {
  const { slug } = await params;
  const p = practices.find((x) => x.slug === slug);
  const lead = team.find((m) => m.name === p.lead);
  const rel = articles.slice(0, 2);
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-14 lg:py-20">
          <div className="mb-6 flex items-center gap-2 text-[11.5px] text-slate2">
            <Link href="/practices" className="hover:text-bronze">مجالات العمل</Link>
            <span className="text-ink/20">/</span>
            <span>{p.group}</span>
          </div>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="h1 mb-6">{p.title}</h1>
              <p className="lede max-w-2xl">{p.intro}</p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-ink/10 p-7">
                <p className="eyebrow mb-3">المحامي المسؤول</p>
                <p className="font-display text-xl">{p.lead}</p>
                <p className="mt-1 text-[13px] text-slate2">{lead ? lead.role : ''}</p>
                <div className="mt-5 border-t border-ink/10 pt-5 text-[13px] text-slate2">
                  <p>للتواصل المباشر بشأن هذا المجال:</p>
                  <p dir="ltr" className="mt-1 text-right text-ink">{site.phone}</p>
                </div>
                <Link href="/contact" className="btn-ghost mt-5 w-full">اطلب استشارة</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-14 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h2 mb-8">ما نقدمه</h2>
          <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
            {p.items.map((it) => (
              <div key={it} className="bg-ivory p-6">
                <p className="text-[14px] leading-[1.8]">{it}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <h2 className="h2 mb-8">كيف نعمل</h2>
          <ol className="space-y-6">
            {[
              { n: '٠١', t: 'جلسة نطاق', d: 'نحدد المسألة والقرار المطلوب والوقت المتاح.' },
              { n: '٠٢', t: 'قراءة الملف', d: 'الوقائع والوثائق، وتحديد ما ينقص.' },
              { n: '٠٣', t: 'خيارات ومخاطر', d: 'مذكرة قصيرة: خيارات، تكلفة، أثر.' },
              { n: '٠٤', t: 'تنفيذ ومتابعة', d: 'صياغة أو ترافع أو تفاوض، مع تحديث دوري.' },
            ].map((s) => (
              <li key={s.n} className="flex gap-5 border-t border-ink/10 pt-5">
                <span className="num text-[12px] text-bronze">{s.n}</span>
                <div>
                  <h3 className="mb-1 font-display text-lg">{s.t}</h3>
                  <p className="text-[13px] leading-[1.9] text-slate2">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white/40">
        <div className="wrap py-16">
          <h2 className="h2 mb-8">مقالات ذات صلة</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {rel.map((x) => (
              <Link key={x.slug} href={`/insights/${x.slug}`} className="group border-t border-ink/20 pt-5">
                <p className="mb-2 text-[11px] text-slate2">{x.date} · {x.minutes} دقائق</p>
                <h3 className="font-display text-xl leading-snug group-hover:text-bronze">{x.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
