import Link from 'next/link';
import { team } from '../../../lib/data';
import { site } from '../../../lib/site';
import Reveal from '../../../components/Reveal';

export const metadata = { title: 'Team' };

const bios = {
  'nawaf-albwardi': 'Founded the firm in 1998 after eight years in the legal department of a listed industrial group. He works with boards and shareholders on corporate structure and transactions, and starts every mandate with the same question: what decision will you take on the basis of this advice?',
  'marwan-alshabanat': 'Handles construction disputes and commercial arbitration, and has appeared in more than 120 hearings before the commercial courts. He reads the site records and correspondence before the contract, because the facts decide. He puts a written assessment before the first hearing and updates it as the record changes.',
};

const nameEn = { 'nawaf-albwardi': 'Nawaf bin Khalid Al-Bwardi', 'marwan-alshabanat': 'Marwan bin Saleh Al-Shabanat' };
const officesEn = { 'nawaf-albwardi': 'Riyadh', 'marwan-alshabanat': 'Riyadh · Dubai' };
const barsEn = {
  'nawaf-albwardi': 'Member, Saudi Bar Association · Licensed to appear before the Courts of Appeal',
  'marwan-alshabanat': 'Member, Saudi Bar Association · Accredited arbitrator, Commercial Arbitration Centre',
};

const roles = { 'nawaf-albwardi': 'Founding partner · Corporate & M&A', 'marwan-alshabanat': 'Partner · Arbitration, Construction & Litigation' };
const prior = {
  'nawaf-albwardi': 'Eight years in-house at a listed industrial group, then three years at a commercial firm in Riyadh.',
  'marwan-alshabanat': 'Judicial clerk, then litigator at a Riyadh practice; more than 120 hearings in commercial and labour courts.',
};

export default function TeamEn() {
  return (
    <>
      <section className="shell pt-12">
        <p className="label">The Team</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">The team.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">Two partners lead the firm, working with more than thirty lawyers and consultants. Every mandate goes to one responsible lawyer who stays with it to the end.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-14">
        <div className="border-t border-ink/20">
          {team.map((m, i) => (
            <Reveal key={m.slug} delay={i * 60}>
              <div className="grid gap-x-10 gap-y-4 border-b border-ink/15 py-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2 className="display text-[clamp(1.5rem,2.4vw,2.1rem)]">{nameEn[m.slug]}</h2>
                  <p className="mt-2 text-[12.5px] text-copper2">{roles[m.slug]}</p>
                  <p className="mt-4 text-[12px] text-ink/60">{officesEn[m.slug]} · Arabic &amp; English</p>
                </div>
                <div className="lg:col-span-8">
                  <p className="body">{bios[m.slug]}</p>
                  <p className="small mt-4">{prior[m.slug]}</p>
                  <p className="mt-4 text-[12px] text-ink/60">{barsEn[m.slug]}</p>
                  <div className="mt-5 flex flex-wrap gap-6">
                    <a href={`mailto:${site.email}`} className="text-[12.5px] text-copper hover:underline" dir="ltr">{site.email}</a>
                    <Link href="/en/contact" className="text-[12.5px] text-copper hover:underline">Contact the firm</Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-[70ch] text-[13.5px] leading-[2] text-ink/70">
          Beyond the two partners, more than thirty lawyers and consultants work across the eight practice areas, supported by legal researchers and translators. Mandate teams are built from the responsible partner, a senior associate, an associate and a researcher, depending on the size of the file.
        </p>
      </section>
    </>
  );
}
