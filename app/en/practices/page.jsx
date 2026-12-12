import { practices, groups } from '../../../lib/data';

export const metadata = { title: 'Practices' };

export default function EnPractices() {
  return (
    <div dir="ltr" className="text-left">
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">Practices</p>
          <h1 className="h1 max-w-3xl mb-6">Twelve practice areas, one team that reads the whole file.</h1>
          <p className="lede max-w-2xl">Grouped in four families. If your matter is not listed, describe it in three sentences and we will tell you where it belongs.</p>
        </div>
      </section>
      <div className="wrap py-16">
        {groups.map((g) => (
          <section key={g} className="mb-14">
            <div className="mb-6 flex items-center gap-4">
              <h2 className="h3">{g}</h2><span className="rule flex-1" />
            </div>
            <div className="grid gap-px bg-ink/10 md:grid-cols-2">
              {practices.filter((p) => p.group === g).map((p) => (
                <div key={p.slug} className="bg-ivory p-6">
                  <h3 className="mb-2 font-display text-lg">{p.title}</h3>
                  <p className="text-[13px] leading-[1.85] text-slate2">{p.excerpt}</p>
                  <p className="mt-3 text-[11.5px] text-ink/45">Lead: {p.lead}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
