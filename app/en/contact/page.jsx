import Link from 'next/link';
import { site } from '../../../lib/site';
import ContactForm from '../../../components/ContactForm';
import Reveal from '../../../components/Reveal';
import WhatsApp from '../../../components/WhatsApp';

export const metadata = { title: 'Contact' };

export default function ContactEn() {
  return (
    <>
      <section className="shell pt-12">
        <p className="label">Contact</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7"><h1 className="h1">Write to us.</h1></div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">Three sentences are enough to start. The team reviews the initial enquiry and confirms the next step and response timing after scope is understood.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-14">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm en={true} />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-ink/20 pt-5">
              <p className="label mb-3">Direct</p>
              <a href={`mailto:${site.email}`} className="text-[14px] text-copper hover:underline" dir="ltr">{site.email}</a>
              <p className="small mt-2">Sunday – Thursday, 9:00 am – 6:00 pm (GMT+3)</p>
              <div className="mt-4"><WhatsApp variant="inline" en={true} /></div>
            </div>
            <div className="mt-10 border-t border-ink/20 pt-5">
              <p className="label mb-3">Offices</p>
              {site.offices.map((o) => (
                <Reveal key={o.city}>
                  <div className="mb-5">
                    <p className="display text-[18px]">{o.city}</p>
                    <p className="small mt-1">{o.line}</p>
                    <a href={o.map} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-[12px] text-copper hover:underline">Open in map</a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-16 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-ink/20 p-8">
          <p className="h3">Prefer the Arabic version?</p>
          <Link href="/contact" className="btn-line">العربية</Link>
        </div>
      </section>
    </>
  );
}
