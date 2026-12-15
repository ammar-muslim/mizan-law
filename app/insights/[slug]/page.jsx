import Link from 'next/link';
const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
import { articles } from '../../../lib/data';
import { site, img } from '../../../lib/site';
import WhatsApp from '../../../components/WhatsApp';
import ReadingProgress from '../../../components/ReadingProgress';
import ClauseCompare from '../../../components/ClauseCompare';

const ART_IMG = {
  'penalty-clause': 'https://images.pexels.com/photos/8939100/pexels-photo-8939100.jpeg?auto=compress&w=1260&h=750&dpr=1',
  'shareholders-agreement': 'https://images.pexels.com/photos/8939055/pexels-photo-8939055.jpeg?auto=compress&w=1260&h=750&dpr=1',
  'due-diligence': 'https://images.pexels.com/photos/8939048/pexels-photo-8939048.jpeg?auto=compress&w=1260&h=750&dpr=1',
};

export const dynamicParams = false;
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  const url = `https://ammar-muslim.github.io/mizan-law/insights/${slug}/`;
  return { title: a ? a.title : 'مقال', description: a ? a.excerpt : '', alternates: { canonical: url } };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  const more = articles.filter((x) => x.slug !== slug);
  return (
    <>
      <ReadingProgress />
      <article>
        <header className="shell pt-10">
          <div className="flex items-center gap-3 text-[11.5px] text-ink/60">
            <Link href="/insights" className="hover:text-copper">مقالات</Link><span className="text-ink/20">/</span><span>{a.kicker}</span>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <h1 className="h1 max-w-[22ch]">{a.title}</h1>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-ink/15 py-4 text-[12px] text-ink/65">
            <span>{a.author}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em]">{a.date}</span>
            <span className="whitespace-nowrap text-[11.5px] text-ink/60">{arNum(a.minutes)} دقائق قراءة</span>
          </div>
        </header>

        <div className="shell mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-3">
            <p className="lede mb-12 max-w-[60ch]">{a.excerpt}</p>
            <div className="prose max-w-[62ch]">
              {a.body.map((s, idx) => (
                <div className="sec" key={s.h}>
                  <h2>{s.h}</h2>
                  <p>{s.p}</p>
                  {idx === 1 && a.slug === 'penalty-clause' && <ClauseCompare />}
                  {idx === 1 && (
                    <figure className="my-12 -mx-6 sm:-mx-10 lg:mx-0">
                      <div className="aspect-[3/2] w-full overflow-hidden bg-ink/5">
                        <img src={ART_IMG[a.slug]?.startsWith('http') ? ART_IMG[a.slug] : img(ART_IMG[a.slug] || 'library')} alt={a.title} loading="lazy" className="h-full w-full object-cover" />
                      </div>
                      <figcaption className="caption">
                        <span className="text-copper">—</span>
                        <span>{a.kicker}</span>
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-14 border border-ink/15 bg-white/40 p-6 text-[12.5px] leading-[2] text-ink/68">
              هذا المقال محتوى تعريفي عام، ولا يُعد استشارة قانونية ولا يغني عن مراجعة ملف بعينه. الأنظمة تتغير، ويجب التحقق من النص الساري وقت العمل.
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-ink/15 pt-8">
              <div>
                <p className="label mb-1">Author</p>
                <p className="display text-[18px]">{a.author}</p>
              </div>
              <div className="ms-auto flex items-center gap-6">
                <Link href="/contact" className="btn-solid">تحدث مع المكتب</Link>
                <WhatsApp variant="inline" />
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="shell mt-24 border-t border-ink/15 pt-10">
        <p className="label-ar mb-6">اقرأ أيضًا</p>
        <div className="grid gap-8 md:grid-cols-2">
          {more.map((m) => (
            <Link key={m.slug} href={`/insights/${m.slug}`} className="group border-t border-ink/20 pt-5">
              <p className="label mb-2">{m.kicker} · {m.date}</p>
              <h3 className="display text-[20px] leading-[1.5] transition-colors group-hover:text-copper">{m.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
