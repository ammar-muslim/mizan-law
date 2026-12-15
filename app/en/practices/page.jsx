import Link from 'next/link';
import { practices } from '../../../lib/practices';
import Reveal from '../../../components/Reveal';

export const metadata = { title: 'Practice', alternates: { canonical:'https://ammar-muslim.github.io/mizan-law/en/practices/',languages:{ar:'https://ammar-muslim.github.io/mizan-law/practices/',en:'https://ammar-muslim.github.io/mizan-law/en/practices/'} } };

const blurb = {
  CORPORATE: 'Shareholder agreements, governance and the commercial contracts that decide how a company behaves on an ordinary day.',
  'MERGERS & ACQUISITIONS': 'Due diligence, deal structure and closing mechanics, written so the board can defend the decision later.',
  ARBITRATION: 'Construction and commercial arbitration, from the request for arbitration to enforcement.',
  LITIGATION: 'Commercial and labour disputes before the courts and committees, with a written assessment before the first hearing.',
  EMPLOYMENT: 'Contracts, policies and end-of-service files, drafted to be applied by a line manager, not only by a lawyer.',
  'REAL ESTATE': 'Development agreements, leases and construction contracts, with a working mechanism for change orders.',
  REGULATORY: 'Licensing, compliance programmes and data protection, built to be run by the team that owns them.',
  'INTELLECTUAL PROPERTY': 'Trademarks, licensing and software rights, documented before they need to be proved.',
};

export default function PracticesEn() {
  return (
    <>
      <section className="shell pt-12">
        <p className="label">Expertise</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">Eight practice<br />areas.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">Each practice area addresses a distinct legal need. The scope of any engagement is defined by the matter, applicable law and agreed instructions.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-14">
        <div className="border-t border-ink/20">
          {practices.map((p, i) => (
            <Reveal key={p.slug} delay={i * 40}>
              <div className="grid gap-x-10 gap-y-3 border-b border-ink/15 py-8 lg:grid-cols-12">
                <span className="num text-[13px] lg:col-span-1">{['01', '02', '03', '04', '05', '06', '07', '08'][i]}</span>
                <h2 className="display text-[clamp(1.3rem,2vw,1.8rem)] lg:col-span-4">{p.en.split(' ').map((w) => w[0] + w.slice(1).toLowerCase()).join(' ')}</h2>
                <p className="body lg:col-span-6">{blurb[p.en]}</p>
                <div className="lg:col-span-1 lg:text-end">
                  <Link href="/en/contact" className="text-[12px] text-copper hover:underline">Ask</Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-16 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-ink/20 p-8">
          <p className="h3">Not sure which area your matter sits in?</p>
          <Link href="/en/contact" className="btn-solid">Write to us</Link>
        </div>
      </section>
    </>
  );
}
