import Link from 'next/link';
const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
import { articles } from '../../lib/data';
import Reveal from '../../components/Reveal';

export const metadata = { title: 'مقالات' , alternates: { canonical: 'https://ammar-muslim.github.io/mizan-law/insights/' } };

export default function Insights() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Notes from the File</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">مقالات</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">مقالات توعوية تشرح مسائل قانونية عامة، ولا تمثل استشارة قانونية أو وصفًا لملفات عملاء.</p>
          </div>
        </div>
      </section>
      <section className="shell mt-14">
        <div className="border-t border-ink/20">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 60}>
              <Link href={`/insights/${a.slug}`} className="group grid gap-x-10 gap-y-4 border-b border-ink/15 py-10 lg:grid-cols-12">
                <div className="lg:col-span-9">
                  <p className="label mb-3">{a.kicker}</p>
                  <h2 className="h3 max-w-3xl transition-colors group-hover:text-copper">{a.title}</h2>
                  <p className="body mt-3 max-w-2xl">{a.excerpt}</p>
                  <p className="mt-4 text-[12px] text-ink/68">{a.author}</p>
                </div>
                <div className="lg:col-span-3 lg:pt-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65">{a.date}</p>
                  <p className="mt-1 whitespace-nowrap text-[11.5px] text-ink/60">{arNum(a.minutes)} دقائق قراءة</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
