import Reveal from '../../components/Reveal';

export const metadata = { title: 'الاعتمادات والتصنيف' };

const rankings = [
  ['دليل Chambers Global ٢٠٢٦', 'نطاق ١ — الشركات والصفقات', 'السعودية'],
  ['Legal 500 EMEA ٢٠٢٦', 'نطاق ٢ — التحكيم التجاري', 'السعودية والإمارات'],
  ['IFLR1000 ٢٠٢٥', 'مكتب مُصنّف — أسواق المال', 'السعودية'],
  ['Chambers Global ٢٠٢٥', 'نطاق ٢ — التقاضي', 'السعودية'],
  ['Legal 500 EMEA ٢٠٢٥', 'نطاق ٣ — العقارات والإنشاءات', 'الإمارات'],
  ['Who\'s Who Legal ٢٠٢٥', 'شريكان مُصنّفان في التحكيم', 'إقليمي'],
];

const people = [
  ['غيث الشمري', 'Chambers Global — Band 1، تحكيم', 'منذ ٢٠٢١'],
  ['لينا الحربي', 'Legal 500 — Leading Individual، شركات', 'منذ ٢٠٢٢'],
  ['معاذ الجهني', 'Who\'s Who Legal — Arbitration', 'منذ ٢٠٢٤'],
];

export default function Awards() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Recognition</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">التصنيف<br />لا يُشترى.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">التصنيفات تُبنى على آراء عملاء ومحامين منافسين تُجمع سنويًا. نذكر ما حصلنا عليه فقط، بلا شعارات ملوّنة.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-14">
        <div className="border-t border-ink/20">
          {rankings.map((r, i) => (
            <Reveal key={r[0] + r[1]} delay={i * 40}>
              <div className="grid gap-x-10 gap-y-2 border-b border-ink/15 py-6 lg:grid-cols-12">
                <p className="h4 lg:col-span-4">{r[0]}</p>
                <p className="body lg:col-span-5">{r[1]}</p>
                <p className="small lg:col-span-3 lg:text-end">{r[2]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-16">
        <p className="label mb-6">Named Individuals</p>
        <div className="grid gap-px bg-ink/15 sm:grid-cols-3">
          {people.map((p) => (
            <div key={p[0]} className="bg-paper p-7">
              <p className="h4">{p[0]}</p>
              <p className="mt-3 text-[12.5px] text-ink/70">{p[1]}</p>
              <p className="num mt-3 text-[12px]">{p[2]}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
