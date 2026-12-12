import Link from 'next/link';
import { site } from '../../../lib/site';

export const metadata = { title: 'About' };

export default function EnAbout() {
  return (
    <div dir="ltr" className="text-left">
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">About</p>
          <h1 className="h1 max-w-3xl">Small enough to know your file. Large enough to carry it.</h1>
        </div>
      </section>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="prose-ar lg:col-span-7">
          <p>The firm was built on one idea: clients do not buy pages of statutory text, they buy a decision that can be defended before a board, a court or a regulator.</p>
          <p>Every engagement starts with a scope meeting: what the matter is, what decision is required, what time is available and what it costs. The engagement is then assigned to one responsible lawyer who stays with it to the end.</p>
          <h2>How we work</h2>
          <p>We read the facts and the documents first, then set out the options and the risk attached to each, then recommend. We do not start with litigation unless it is the cheapest route, and we say so plainly when it is not.</p>
          <h2>Languages and licensing</h2>
          <p>We work in Arabic and English. All litigating lawyers are registered on the practising lawyers roll; our consultants work under the firm’s responsibility. Licence details are added at handover.</p>
        </div>
        <div className="lg:col-span-5">
          <div className="border border-ink/10 p-7">
            <h3 className="mb-4 font-display text-lg">Offices</h3>
            <ul className="space-y-4 text-[13.5px] text-slate2">
              {site.offices.map((o) => (
                <li key={o.city} className="border-b border-ink/5 pb-4 last:border-0 last:pb-0">
                  <span className="text-ink">{o.city}</span> — {o.line}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/en/contact" className="btn-primary mt-6">Contact the firm</Link>
        </div>
      </section>
    </div>
  );
}
