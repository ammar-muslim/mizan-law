import { site } from '../../../lib/site';

export const metadata = { title: 'Contact' };

export default function EnContact() {
  return (
    <div dir="ltr" className="text-left">
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">Contact</p>
          <h1 className="h1 max-w-3xl mb-6">Write the matter in three sentences.</h1>
          <p className="lede max-w-2xl">We do not need the full file at the start. We need enough to know whether this is the right place for your matter.</p>
        </div>
      </section>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="border border-ink/10 p-7">
            <ul className="space-y-4 text-[13.5px] text-slate2">
              <li><p className="mb-1 text-[11px] tracking-[0.16em] text-bronze uppercase">Phone</p><p className="text-ink">{site.phone}</p></li>
              <li><p className="mb-1 text-[11px] tracking-[0.16em] text-bronze uppercase">Email</p><p className="text-ink">{site.email}</p></li>
              <li><p className="mb-1 text-[11px] tracking-[0.16em] text-bronze uppercase">Hours</p><p className="text-ink">Sunday – Thursday, 9:00 – 18:00 (GMT+3)</p></li>
              <li><p className="mb-1 text-[11px] tracking-[0.16em] text-bronze uppercase">Licensing</p><p className="text-ink">Firm licence number and registration details are added at handover.</p></li>
            </ul>
          </div>
          <p className="mt-6 text-[12px] text-slate2">This page is part of a design demo. No data is submitted to any party.</p>
        </div>
        <div className="lg:col-span-6">
          <div className="grid gap-px bg-ink/10">
            {site.offices.map((o) => (
              <div key={o.city} className="bg-ivory p-5">
                <p className="font-display text-base">{o.city}</p>
                <p className="mt-1 text-[12.5px] text-slate2">{o.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
