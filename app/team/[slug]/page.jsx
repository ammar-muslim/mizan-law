import Link from 'next/link';
import { team, practices, articles } from '../../../lib/data';

export const dynamicParams = false;
export function generateStaticParams() { return team.map((m) => ({ slug: m.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  return { title: m ? m.name : 'محامٍ' };
}

export default async function Profile({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  const authored = articles.filter((x) => x.author === m.name);
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-14 lg:py-20">
          <div className="mb-6 flex items-center gap-2 text-[11.5px] text-slate2">
            <Link href="/team" className="hover:text-bronze">الفريق</Link>
            <span className="text-ink/20">/</span>
            <span>{m.name}</span>
          </div>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="grid aspect-[4/5] place-items-center border border-ink/10 bg-ivory2">
                <span className="font-display text-6xl text-ink/20">{m.initials}</span>
              </div>
            </div>
            <div className="lg:col-span-8">
              <h1 className="h1 mb-2">{m.name}</h1>
              <p className="mb-6 text-[15px] text-bronze">{m.role} · {m.practice}</p>
              <p className="body-p max-w-2xl mb-8">{m.bio}</p>
              <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
                <div className="bg-ivory p-5">
                  <p className="eyebrow mb-2">درجة الترافع</p>
                  <p className="text-[14px]">{m.degree}</p>
                </div>
                <div className="bg-ivory p-5">
                  <p className="eyebrow mb-2">اللغات</p>
                  <p className="text-[14px]">{m.langs}</p>
                </div>
                <div className="bg-ivory p-5">
                  <p className="eyebrow mb-2">التركيز</p>
                  <p className="text-[14px]">{m.focus.join(' · ')}</p>
                </div>
                <div className="bg-ivory p-5">
                  <p className="eyebrow mb-2">التأهيل</p>
                  <ul className="space-y-1 text-[13.5px]">{m.edu.map((e) => <li key={e}>{e}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h2 mb-6">مجالات مرتبطة</h2>
            <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
              {practices.filter((p) => m.practice.includes(p.title.split(' ')[0])).slice(0, 4).map((p) => (
                <Link key={p.slug} href={`/practices/${p.slug}`} className="bg-ivory p-6 hover:bg-white">
                  <h3 className="font-display text-lg hover:text-bronze">{p.title}</h3>
                  <p className="mt-1 text-[12.5px] text-slate2">{p.group}</p>
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="h2 mb-6">كتابات</h2>
            {authored.length ? authored.map((x) => (
              <Link key={x.slug} href={`/insights/${x.slug}`} className="mb-4 block border-t border-ink/15 pt-4">
                <h3 className="font-display text-lg hover:text-bronze">{x.title}</h3>
                <p className="mt-1 text-[11.5px] text-slate2">{x.date}</p>
              </Link>
            )) : <p className="text-[13.5px] text-slate2">لا توجد مقالات منشورة بعد.</p>}
            <Link href="/contact" className="btn-primary mt-6">تواصل مع {m.name.split(' ')[0]}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
