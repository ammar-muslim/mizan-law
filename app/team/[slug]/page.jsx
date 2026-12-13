import Link from 'next/link';
import { team, articles } from '../../../lib/data';
import { practices } from '../../../lib/practices';
import { site } from '../../../lib/site';
import WhatsApp from '../../../components/WhatsApp';

export const dynamicParams = false;
export function generateStaticParams() { return team.map((m) => ({ slug: m.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  return { title: m ? m.name : 'الفريق' };
}

export default async function Member({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  const related = practices.filter((p) => m.focus.includes(p.title.split(' ')[0])).slice(0, 4);
  const authored = articles.filter((a) => a.author === m.name);
  return (
    <>
      <section className="shell pt-10">
        <div className="flex items-center gap-3 text-[11.5px] text-ink/60">
          <Link href="/team" className="hover:text-copper">الفريق</Link><span className="text-ink/20">/</span><span>{m.name}</span>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="h1">{m.name}</h1>
            <p className="mt-4 text-[15px] text-copper2">{m.role} · {m.focus}</p>
            <p className="body mt-8 max-w-[60ch]">{m.bio}</p>
          </div>
          <div className="lg:col-span-4 lg:pt-4">
            <dl className="border-t border-ink/20">
              {[['درجة الترافع', m.degree], ['الخبرة', m.years], ['اللغات', m.langs]].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between border-b border-ink/15 py-3">
                  <dt className="text-[11.5px] text-ink/60">{k}</dt>
                  <dd className="text-[13.5px]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <p className="label-ar mb-3">الترخيص</p>
              <p className="text-[13px] leading-[1.95] text-ink/75">{m.bars}</p>
            </div>
            <div className="mt-6">
              <p className="label-ar mb-3">قبل الانضمام</p>
              <p className="text-[13px] leading-[1.95] text-ink/75">{m.prior}</p>
            </div>
            <div className="mt-6">
              <p className="label-ar mb-3">التأهيل</p>
              <ul className="space-y-2 text-[13px] text-ink/72">
                {m.edu.map((e) => <li key={e} className="border-b border-ink/10 pb-2">{e}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-16">
        <p className="label mb-4">Selected Matters</p>
        <h2 className="h3 mb-6">تكليفات مختارة</h2>
        <div className="border-t border-ink/20">
          {m.matters.map((x, i) => (
            <div key={x} className="grid gap-x-8 gap-y-2 border-b border-ink/15 py-5 sm:grid-cols-12">
              <span className="num text-[13px] sm:col-span-1">{i + 1 < 10 ? '٠' + (i + 1) : i + 1}</span>
              <p className="body sm:col-span-11">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label mb-4">Practice</p>
            <h2 className="h3 mb-6">مجالات مرتبطة</h2>
            <div className="border-t border-ink/15">
              {related.length ? related.map((p) => (
                <Link key={p.slug} href={`/practices/${p.slug}`} className="group flex items-baseline justify-between gap-4 border-b border-ink/15 py-4">
                  <span className="display text-[18px] transition-colors group-hover:text-copper">{p.title}</span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/50">{p.en}</span>
                </Link>
              )) : <p className="small py-4">تُحدد المجالات بحسب التكليف.</p>}
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border border-ink/20 p-7">
              <p className="label-ar mb-3">Direct</p>
              <p className="text-[13px] text-ink/80" dir="ltr">{site.email}</p>
              <Link href="/contact" className="btn-solid mt-5 w-full">تواصل بشأن ملف</Link>
              <div className="mt-3 flex justify-center"><WhatsApp variant="inline" /></div>
            </div>
            {authored.length > 0 && (
              <div className="mt-8">
                <p className="label-ar mb-3">يكتب</p>
                {authored.map((a) => (
                  <Link key={a.slug} href={`/insights/${a.slug}`} className="block border-t border-ink/15 py-3 text-[14px] hover:text-copper">{a.title}</Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
