import Link from 'next/link';
import { BASE, site } from '../../lib/site';
import { practices, sectors } from '../../lib/data';

export const metadata = { title: 'English' };

export default function EnHome() {
  return (
    <div dir="ltr" className="text-left">
      <section className="border-b border-ink/10">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-6">Saudi law firm · Riyadh · Jeddah · Dubai</p>
            <h1 className="h1 mb-6">Advice built on how the market works, not only on what the text says.</h1>
            <p className="lede max-w-xl">
              We work with boards, shareholders and investors on transactions, disputes and regulatory
              matters. Every engagement starts with one question: what decision will you take, and what follows from it?
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/en/contact" className="btn-primary">Request a consultation</Link>
              <Link href="/en/practices" className="btn-ghost">Our practices</Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-ivory2">
              <img src={`${BASE}/images/hero-office.jpg`} alt="Firm office" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>
      <section className="wrap py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="h2">Practices</h2>
          <Link href="/en/practices" className="text-sm text-bronze hover:underline">All practices →</Link>
        </div>
        <div className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((p) => (
            <div key={p.slug} className="bg-ivory p-6">
              <p className="mb-2 text-[10.5px] tracking-[0.18em] text-bronze uppercase">{p.group}</p>
              <h3 className="mb-2 font-display text-lg">{p.title}</h3>
              <p className="text-[12.5px] leading-[1.8] text-slate2">{p.excerpt}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-ink text-ivory">
        <div className="wrap py-16">
          <h2 className="h2 mb-8 text-ivory">Sectors</h2>
          <div className="grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s) => (
              <div key={s.title} className="bg-ink p-6">
                <h3 className="mb-1 font-display text-base text-ivory">{s.title}</h3>
                <p className="text-[12px] leading-[1.8] text-ivory/55">{s.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap py-16">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-ink/15 p-8">
          <div>
            <h2 className="h2 mb-2">Start with the question.</h2>
            <p className="text-[14px] text-slate2">Tell us the matter in three sentences. We will tell you what it needs.</p>
          </div>
          <Link href="/en/contact" className="btn-primary">Contact</Link>
        </div>
        <p className="mt-8 text-[12px] text-slate2">
          <Link href="/" className="text-bronze hover:underline">← النسخة العربية</Link>
        </p>
      </section>
    </div>
  );
}
