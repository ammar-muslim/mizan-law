import Link from 'next/link';
import { practices } from '../../lib/practices';
import { stats, articles } from '../../lib/data';
import { site, img } from '../../lib/site';
import Reveal from '../../components/Reveal';
import Counter from '../../components/Counter';
import Marquee from '../../components/Marquee';
import Parallax from '../../components/Parallax';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'Home' };

export default function HomeEn() {
  return (
    <>
      <section className="shell pt-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label">Legal counsel — Riyadh · Jeddah · Dubai</p>
            <h1 className="h1 mt-6">
              Counsel built on<br />reading the market,
              <span className="block text-copper2">not reciting the text.</span>
            </h1>
            <p className="lede mt-8 max-w-xl">
              We work with boards, shareholders and investors on the decision that comes before the document. Every mandate starts with one question: what will you decide on the basis of this advice?
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/en/contact" className="btn-solid">Request a consultation</Link>
              <WhatsApp variant="inline" en={true} />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <p className="text-[13px] leading-[2] text-ink/70">
              Founded in {site.founded}. Three offices. More than thirty lawyers and consultants across eight practice areas.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <div className="parallax-media h-[42vh] w-full overflow-hidden bg-ink/5 sm:h-[56vh]">
          <Parallax className="h-full w-full" strength={0.1}>
            <img src={img('hero')} alt="Stone-arched library with brass lighting" className="h-full w-full object-cover" />
          </Parallax>
        </div>
      </section>

      <section className="mt-12 border-y border-ink/15 py-4">
        <Marquee
          items={[
            'Chambers Global 2026 — Band 1, Corporate & M&A',
            ...articles.map((a) => a.kicker),
            'Legal 500 EMEA 2026 — Band 2, Arbitration',
            'Third office opened in Dubai, 2019',
            'IFLR1000 2025 — ranked, Capital Markets',
          ]}
          speed={54}
          className="text-[12.5px] text-ink/70"
        />
      </section>

      <section className="shell mt-14">
        <div className="grid grid-cols-2 gap-y-10 border-b border-ink/15 pb-12 lg:grid-cols-4">
          {stats.map((s, si) => (
            <div key={s.l} className="px-1">
              <p className="num text-[44px] leading-none"><Counter value={s.k.replace(/[+٪]/g, '')} suffix={s.k.includes('+') ? '+' : ''} /></p>
              <p className="mt-3 text-[12px] text-ink/65">{['Years in practice', 'Offices: Riyadh · Jeddah · Dubai', 'Lawyers and consultants', 'Practice areas'][si]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3"><p className="label">Contents</p></div>
          <div className="lg:col-span-9">
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { n: '01', t: 'Practices', d: 'Eight areas, each led by a partner who knows the file.', h: '/en/practices' },
                { n: '02', t: 'Team', d: 'Two partners, thirty-plus lawyers and consultants.', h: '/en/team' },
                { n: '03', t: 'Insights', d: 'What we see in the files, written in depth.', h: '/insights' },
                { n: '04', t: 'About', d: 'Method, offices and history.', h: '/about' },
              ].map((x) => (
                <Link key={x.n} href={x.h} className="group border-t border-ink/20 pt-4">
                  <span className="num block text-[15px]">{x.n}</span>
                  <span className="mt-3 block display text-[19px] transition-colors group-hover:text-copper">{x.t}</span>
                  <span className="mt-2 block text-[12.5px] leading-[1.9] text-ink/65">{x.d}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-6">
          <div>
            <p className="label mb-3">Practice Areas</p>
            <h2 className="h2">Eight areas</h2>
          </div>
          <Link href="/en/practices" className="btn-line">All practices</Link>
        </div>
        <div className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {practices.map((p, i) => (
            <Reveal key={p.slug} delay={i * 50}>
              <Link href="/en/practices" className="lift group block h-full bg-paper p-6">
                <span className="num text-[12px] text-copper2">{['01', '02', '03', '04', '05', '06', '07', '08'][i]}</span>
                <span className="mt-4 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/55">{p.en}</span>
                <span className="mt-2 block display text-[19px] transition-colors group-hover:text-copper">{p.en.split(' ').map((w) => w[0] + w.slice(1).toLowerCase()).join(' ')}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-20 mb-4">
        <div className="border border-ink/20 p-10 lg:p-14">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="label mb-4">Start</p>
              <h2 className="h2">Start with a question, not a full file.</h2>
              <p className="body mt-3 max-w-xl">Tell us the matter in three sentences. We will tell you whether it needs a lawyer, or only an administrative decision.</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
              <Link href="/en/contact" className="btn-solid">Contact us</Link>
              <WhatsApp variant="inline" en={true} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
