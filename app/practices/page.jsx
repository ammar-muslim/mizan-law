import Link from 'next/link';
import { practices, groups } from '../../lib/data';

export const metadata = { title: 'مجالات العمل' };

export default function Practices() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">مجالات العمل</p>
          <h1 className="h1 max-w-3xl mb-6">اثنا عشر مجالًا، كل مجال بفريق يعرفه من الداخل.</h1>
          <p className="lede max-w-2xl">
            المجالات مرتبة بأربع مجموعات. لو لم تجد مسألتك، اكتبها في ثلاث جمل وسنخبرك إن كانت
            داخل نطاق عملنا أو تحتاج جهة أخرى.
          </p>
          <div className="mt-9 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a key={g} href={`#${g}`} className="tag hover:border-bronze hover:text-bronze">{g}</a>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap py-16">
        {groups.map((g) => {
          const list = practices.filter((p) => p.group === g);
          if (!list.length) return null;
          return (
            <section key={g} id={g} className="mb-16 scroll-mt-28">
              <div className="mb-8 flex items-center gap-4">
                <h2 className="h3">{g}</h2>
                <span className="rule flex-1" />
                <span className="num text-[11px] text-slate2">{list.length} مجالات</span>
              </div>
              <div className="grid gap-px bg-ink/10 md:grid-cols-2">
                {list.map((p) => (
                  <Link key={p.slug} href={`/practices/${p.slug}`} className="group bg-ivory p-7 hover:bg-white">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl group-hover:text-bronze">{p.title}</h3>
                      <span aria-hidden className="text-bronze opacity-0 transition group-hover:opacity-100">←</span>
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.9] text-slate2">{p.excerpt}</p>
                    <p className="mt-4 text-[11.5px] text-ink/45">المسؤول: {p.lead}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
