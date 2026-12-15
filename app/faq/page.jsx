import Link from 'next/link';
import { faqs } from '../../lib/faq';
import Reveal from '../../components/Reveal';
import Accordion from '../../components/Accordion';

export const metadata = { title: 'أسئلة شائعة' , alternates: { canonical: 'https://ammar-muslim.github.io/mizan-law/faq/' } };

export default function Faq() {
  return (
    <>
      <section className="shell pt-10 lg:pt-12">
        <p className="label">Straight Answers</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">أسئلة تُسأل<br />قبل التوقيع.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">الأتعاب، ومدة الرد، وحدود ما نقبله. عشر إجابات مختصرة بدل اجتماع تعريفي طويل.</p>
          </div>
        </div>
      </section>
      <section className="shell mt-14">
        <Accordion items={faqs} />
      </section>
    </>
  );
}
