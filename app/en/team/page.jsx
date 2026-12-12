import { team } from '../../../lib/data';

export const metadata = { title: 'Team' };

export default function EnTeam() {
  return (
    <div dir="ltr" className="text-left">
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">Team</p>
          <h1 className="h1 max-w-3xl">You know who is on your file, by name and by court level.</h1>
        </div>
      </section>
      <div className="wrap grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => (
          <div key={m.slug}>
            <div className="mb-4 grid aspect-[4/5] place-items-center border border-ink/10 bg-ivory2">
              <span className="font-display text-4xl text-ink/25">{m.initials}</span>
            </div>
            <h3 className="font-display text-lg">{m.name}</h3>
            <p className="text-[12.5px] text-slate2">{m.role}</p>
            <p className="mt-1 text-[11.5px] text-ink/45">{m.practice}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
