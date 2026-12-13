import { ar } from '../../lib/num';
import Link from 'next/link';
import { team } from '../../lib/data';
import Contents from '../../components/Contents';
import Reveal from '../../components/Reveal';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'الفريق' };

export default function Team() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">The Team</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">الفريق</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">شريكان يقودان المكتب، ويعمل معهما أكثر من ثلاثين محاميًا ومستشارًا. كل تكليف يُسند إلى محامٍ مسؤول واحد يبقى معه حتى النهاية.</p>
          </div>
        </div>
        <div className="mt-10">
          <Contents items={[{ id: 'list', label: 'قائمة الفريق' }, { id: 'contact', label: 'تواصل' }]} />
        </div>
      </section>

      <section id="list" className="shell mt-8 scroll-mt-24">
        <div className="hidden border-b border-ink/25 pb-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/60 sm:grid sm:grid-cols-12 sm:gap-x-8">
          <span className="sm:col-span-1">#</span>
          <span className="sm:col-span-3">الاسم</span>
          <span className="sm:col-span-3">الدور</span>
          <span className="sm:col-span-2">المجال</span>
          <span className="sm:col-span-2">المحاكم · اللغات</span>
          <span className="sm:col-span-1 text-end">الملف</span>
        </div>
        <div className="border-t border-ink/20">
          {team.map((m, i) => (
            <Reveal key={m.slug} delay={i * 40}>
              <Link href={`/team/${m.slug}`} className="group grid items-baseline gap-x-8 gap-y-2 border-b border-ink/15 py-7 transition-colors hover:bg-white/40 sm:grid-cols-12">
                <span className="num text-[13px] sm:col-span-1">{ar(i + 1)}</span>
                <span className="display text-[clamp(1.35rem,2.2vw,1.9rem)] transition-colors group-hover:text-copper sm:col-span-3">{m.name}</span>
                <span className="text-[13.5px] text-ink/80 sm:col-span-3">{m.role}</span>
                <span className="text-[13px] text-ink/70 sm:col-span-2">{m.focus}</span>
                <span className="text-[11.5px] leading-[1.8] text-ink/65 sm:col-span-2">
                  {m.degree} · {m.langs}
                </span>
                <span className="hidden text-end text-[11px] text-ink/65 transition-colors group-hover:text-copper sm:col-span-1 sm:block">الملف ←</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-[70ch] text-[13.5px] leading-[2] text-ink/70">
          إلى جانب الشريكين، يعمل في المكتب أكثر من ثلاثين محاميًا ومستشارًا موزعين على المجالات الثمانية، وفريق دعم من الباحثين القانونيين والمترجمين. تُبنى فرق التكليف من الشريك المسؤول عن المجال، ومحامٍ أول، ومحامٍ، وباحث، بحسب حجم الملف.
        </p>
      </section>

      <section id="contact" className="shell mt-16 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-ink/20 p-8">
          <div>
            <p className="label mb-2">Contact</p>
            <p className="h3">تريد التحدث إلى محامٍ محدد؟</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn-solid">تواصل معنا</Link>
            <WhatsApp variant="inline" />
          </div>
        </div>
      </section>
    </>
  );
}
