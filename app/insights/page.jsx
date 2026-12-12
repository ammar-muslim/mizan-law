import Link from 'next/link';
import { articles } from '../../lib/data';

export const metadata = { title: 'مقالات' };

export default function Insights() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">مقالات</p>
          <h1 className="h1 max-w-3xl mb-6">ما نكتبه، نكتبه لأننا نراه في الملفات.</h1>
          <p className="lede max-w-2xl">محتوى تعريفي عام، وليس استشارة قانونية. لكل ملف وقائعه.</p>
        </div>
      </section>
      <div className="wrap py-16">
        <div className="divide-y divide-ink/10">
          {articles.map((x) => (
            <Link key={x.slug} href={`/insights/${x.slug}`} className="group grid gap-6 py-10 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="text-[12px] text-slate2">{x.date}</p>
                <p className="mt-1 text-[11.5px] text-ink/45">{x.minutes} دقائق قراءة</p>
              </div>
              <div className="md:col-span-9">
                <h2 className="mb-3 font-display text-2xl leading-snug group-hover:text-bronze">{x.title}</h2>
                <p className="max-w-2xl text-[13.5px] leading-[1.9] text-slate2">{x.excerpt}</p>
                <p className="mt-4 text-[11.5px] text-ink/45">{x.author}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
