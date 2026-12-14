import { site } from '../../lib/site';
import ContactForm from '../../components/ContactForm';
import WhatsApp from '../../components/WhatsApp';

export const metadata = { title: 'تواصل' };

export default function Contact() {
  return (
    <>
      <section className="shell pt-12 lg:pt-16">
        <p className="label">Contact</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="h1">اكتب المسألة<br />في ثلاث جمل.</h1>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="lede">لا نحتاج ملفًا كاملًا في البداية. نحتاج ما يكفي لنعرف إن كان هذا المكان الصحيح لمسألتك.</p>
          </div>
        </div>
      </section>

      <section className="shell mt-10 lg:mt-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-ink/20 pt-5">
              <p className="label mb-4">Direct</p>
              <ul className="space-y-4 text-[13.5px] text-ink/80">
                <li><span className="block text-[11px] text-ink/65">البريد</span><a href={`mailto:${site.email}`} className="text-copper2 hover:underline" dir="ltr">{site.email}</a></li>
                <li><span className="block text-[11px] text-ink/65">الساعات</span>{site.hours}</li>
                <li><span className="block text-[11px] text-ink/65">متوسط الرد</span>بحسب آلية التواصل المعتمدة</li>
              </ul>
              <div className="mt-6"><WhatsApp variant="inline" /></div>
            </div>
            <div className="mt-10 border-t border-ink/20 pt-5">
              <p className="label mb-4">نطاق التغطية المقترح</p>
              {site.offices.map((o) => (
                <div key={o.city} className="mb-4">
                  <p className="text-[13.5px]">{o.city} <span className="text-[11px] text-ink/65">— {o.note}</span></p>
                  <p className="text-[12px] text-ink/65">{o.line}</p>
                  <p className="mt-1 text-[11.5px] text-ink/60">{o.coords}</p>
                  <a href={o.map} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[11.5px] text-copper2 hover:underline">عرض المدينة على الخريطة ←</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
