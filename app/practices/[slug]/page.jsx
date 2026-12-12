import Link from 'next/link';
import { practices } from '../../../lib/practices';
import { team } from '../../../lib/data';
import { site, img } from '../../../lib/site';
import Contents from '../../../components/Contents';
import Reveal from '../../../components/Reveal';
import WhatsApp from '../../../components/WhatsApp';

export const dynamicParams = false;
export function generateStaticParams() { return practices.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = practices.find((x) => x.slug === slug);
  return { title: p ? p.title : 'مجال', description: p ? p.tagline : '' };
}

export default async function Practice({ params }) {
  const { slug } = await params;
  const p = practices.find((x) => x.slug === slug);
  const lead = team.find((m) => m.name === p.lead);
  const i = practices.findIndex((x) => x.slug === slug);
  const next = practices[(i + 1) % practices.length];
  return (
    <>
      <section className="shell pt-8 lg:pt-10">
        <div className="flex items-center gap-3 text-[11.5px] text-ink/60">
          <Link href="/practices" className="hover:text-copper">المجالات</Link>
          <span className="text-ink/20">/</span>
          <span>{p.en}</span>
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="num mb-4 text-[15px]">{p.no}</p>
            <h1 className="h1">{p.title}</h1>
            <p className="lede mt-6 max-w-2xl">{p.tagline}</p>
          </div>
          <div className="lg:col-span-4 lg:pt-10">
            <div className="border-t border-ink/20 pt-4">
              <p className="label mb-2">Responsible Partner</p>
              <p className="display text-[19px]">{p.lead}</p>
              <p className="small mt-1">{lead ? lead.role + ' · ' + lead.degree : ''}</p>
            </div>
          </div>
        </div>
        <div className="mt-12 lg:hidden">
          <Contents items={[
            { id: 'intro', label: 'نظرة عامة' },
            { id: 'actions', label: 'ما نفعله' },
            { id: 'start', label: 'كيف نبدأ' },
            { id: 'faq', label: 'أسئلة يطرحها العملاء' },
          ]} />
        </div>
      </section>

      <section className="shell mt-14">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div id="intro" className="prose max-w-[62ch] scroll-mt-28">
              {p.intro.map((par) => <p key={par.slice(0, 24)}>{par}</p>)}
            </div>

            <figure className="mt-14 -mx-6 sm:-mx-10 lg:mx-0">
              <div className="aspect-[16/9] w-full overflow-hidden bg-ink/5">
                <img src={img(p.image)} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="caption mt-3">
                <span className="text-copper">—</span>
                <span>صورة تعبيرية · {p.en}</span>
              </figcaption>
            </figure>

            <div id="actions" className="mt-16 scroll-mt-28">
              <p className="label-ar mb-4">Scope</p>
              <h2 className="h2 mb-8">ما نفعله</h2>
              <ul>
                {p.actions.map((a, idx) => (
                  <Reveal key={a} delay={idx * 50}>
                    <li className="flex items-baseline gap-6 border-t border-ink/15 py-5 last:border-b">
                      <span className="font-mono text-[10px] text-copper2">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="text-[16px] leading-[1.85] text-ink/88">{a}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>

            <div id="start" className="mt-16 scroll-mt-28">
              <p className="label-ar mb-4">Method</p>
              <h2 className="h2 mb-8">كيف نبدأ</h2>
              <div className="grid gap-px bg-ink/15 sm:grid-cols-2">
                {p.start.map((s, idx) => (
                  <div key={s} className="bg-paper p-7">
                    <span className="num text-[13px]">٠{idx + 1}</span>
                    <p className="mt-3 text-[15px] leading-[1.9] text-ink/88">{s}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="faq" className="mt-16 scroll-mt-28">
              <p className="label-ar mb-4">Questions</p>
              <h2 className="h2 mb-8">أسئلة يطرحها العملاء</h2>
              <div className="border-t border-ink/15">
                {p.faqs.map((f) => (
                  <details key={f.q} className="group border-b border-ink/15 py-6">
                    <summary className="flex cursor-pointer items-start justify-between gap-6 marker:content-none">
                      <span className="display text-[19px] leading-[1.6]">{f.q}</span>
                      <span className="mt-1 text-copper transition group-open:rotate-45" aria-hidden>+</span>
                    </summary>
                    <p className="mt-3 max-w-[62ch] text-[15px] leading-[2] text-ink/80">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="border-t border-ink/20 pt-5">
                <p className="label-ar mb-4">في هذه الصفحة</p>
                <ol className="space-y-2.5 text-[13px] text-ink/68">
                  {[['intro', 'نظرة عامة'], ['actions', 'ما نفعله'], ['start', 'كيف نبدأ'], ['faq', 'أسئلة يطرحها العملاء']].map(([id, l], n) => (
                    <li key={id}><a href={`#${id}`} className="flex gap-3 hover:text-copper"><span className="font-mono text-[10px] text-copper2">0{n + 1}</span>{l}</a></li>
                  ))}
                </ol>
              </div>
              <div className="mt-10 border border-ink/20 p-6">
                <p className="label mb-3">Contact</p>
                <p className="display text-[19px]">{p.lead}</p>
                <p className="small mt-1">{site.hours}</p>
                <p className="mt-3 text-[13px] text-ink/80" dir="ltr">{site.phone}</p>
                <Link href="/contact" className="btn-solid mt-5 w-full">اطلب استشارة</Link>
                <div className="mt-3 flex justify-center"><WhatsApp variant="inline" /></div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="shell mt-24 border-t border-ink/15 pt-8">
        <Link href={`/practices/${next.slug}`} className="group block">
          <div className="flex w-full items-center justify-between gap-6">
            <p className="label-ar">المجال التالي</p>
            <span className="text-copper transition-transform duration-300 group-hover:-translate-x-2">←</span>
          </div>
          <p className="h3 mt-5 w-full transition-colors group-hover:text-copper">{next.title}</p>
        </Link>
      </section>
    </>
  );
}
