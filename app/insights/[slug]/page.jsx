import Link from 'next/link';
import { articles } from '../../../lib/data';

export const dynamicParams = false;
export function generateStaticParams() { return articles.map((x) => ({ slug: x.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const x = articles.find((a) => a.slug === slug);
  return { title: x ? x.title : 'مقال' };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const x = articles.find((a) => a.slug === slug);
  const more = articles.filter((a) => a.slug !== slug);
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-14 lg:py-16">
          <div className="mb-6 flex items-center gap-2 text-[11.5px] text-slate2">
            <Link href="/insights" className="hover:text-bronze">مقالات</Link>
            <span className="text-ink/20">/</span>
            <span>{x.author}</span>
          </div>
          <h1 className="h1 max-w-4xl mb-6">{x.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-[12px] text-slate2">
            <span>{x.author}</span><span className="text-ink/20">·</span>
            <span>{x.date}</span><span className="text-ink/20">·</span>
            <span>{x.minutes} دقائق قراءة</span>
          </div>
        </div>
      </section>

      <article className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <p className="mb-10 border-s-2 border-bronze ps-5 font-display text-xl leading-relaxed text-ink/85">{x.excerpt}</p>
          <div className="prose-ar">
            {x.body.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 border border-ink/10 bg-white/50 p-6 text-[12.5px] leading-[1.9] text-slate2">
            هذا المقال محتوى تعريفي عام، ولا يُعد استشارة قانونية ولا يغني عن مراجعة ملف بعينه.
            الأنظمة تتغير، ويجب التحقق من النص الساري وقت العمل.
          </div>
        </div>
      </article>

      <section className="border-t border-ink/10 bg-white/40">
        <div className="wrap py-16">
          <h2 className="h2 mb-8">اقرأ أيضًا</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/insights/${m.slug}`} className="group border-t border-ink/20 pt-5">
                <p className="mb-2 text-[11px] text-slate2">{m.date}</p>
                <h3 className="font-display text-xl leading-snug group-hover:text-bronze">{m.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
