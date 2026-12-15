'use client';
import { useState } from 'react';
import { site, WA } from '../lib/site';

export default function ContactForm({ en = false }) {
  const [form, setForm] = useState({ name: '', reach: '', area: '', matter: '' });
  const [ready, setReady] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const areas = en
    ? ['Corporate & commercial', 'Mergers & acquisitions', 'Arbitration', 'Litigation', 'Employment', 'Real estate & construction', 'Regulatory & compliance', 'Intellectual property']
    : ['شركات وتجاري', 'اندماج واستحواذ', 'تحكيم', 'تقاضي ومنازعات', 'عمل وتوظيف', 'عقارات وإنشاءات', 'أنظمة وامتثال', 'ملكية فكرية'];

  const body = en
    ? `Name: ${form.name}\nContact: ${form.reach}\nArea: ${form.area}\n\n${form.matter}`
    : `الاسم: ${form.name}\nللتواصل: ${form.reach}\nالمجال: ${form.area}\n\n${form.matter}`;
  const subject = en ? 'Consultation request' : 'طلب استشارة';
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const wa = `${WA.split('?')[0]}?text=${encodeURIComponent(body)}`;

  const field = 'w-full bg-transparent text-[15px] text-ink caret-copper outline-none placeholder:text-ink/35';

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setReady(true); }}
      className="space-y-7"
    >
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
          <span className="label-ar mb-2 block">{en ? 'Name' : 'الاسم'}</span>
          <input required minLength={2} value={form.name} onChange={set('name')} className={`${field} min-h-[44px] py-2`} placeholder={en ? 'Full name' : 'الاسم الكامل'} />
        </label>
        <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
          <span className="label-ar mb-2 block">{en ? 'Phone or email' : 'الجوال أو البريد'}</span>
          <input required minLength={5} value={form.reach} onChange={set('reach')} className={`${field} min-h-[44px] py-2`} placeholder={en ? 'How we reach you' : 'للتواصل'} />
        </label>
      </div>
      <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
        <span className="label-ar mb-2 flex items-center justify-between">{en ? 'Matter' : 'المسألة'}<span className="text-copper" aria-hidden="true">⌄</span></span>
        <select required value={form.area} onChange={set('area')} className={`${field} min-h-[44px] py-2 appearance-none`}>
          <option value="">{en ? 'Choose an area' : 'اختر المجال'}</option>
          {areas.map((a) => <option key={a}>{a}</option>)}
        </select>
      </label>
      <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
        <span className="label-ar mb-2 block">{en ? 'The matter in three sentences' : 'المسألة في ثلاث جمل'}</span>
        <textarea required minLength={20} maxLength={2000} rows={4} value={form.matter} onChange={set('matter')} className={`${field} resize-none leading-[2]`} placeholder={en ? 'What decision do you need?' : 'ما القرار الذي تحتاجه؟'} />
      </label>

      {!ready ? (
        <div className="flex flex-wrap items-center gap-6">
          <button type="submit" className="btn-solid w-full sm:w-auto">{en ? 'Prepare the message' : 'جهّز الرسالة'}</button>
          <p className="text-[11.5px] text-ink/65">{en ? 'Nothing is stored on this site. You send the message yourself from your own WhatsApp or email.' : 'لا يُخزَّن شيء على هذا الموقع. أنت من يرسل الرسالة من واتساب أو بريدك.'}</p>
        </div>
      ) : (
        <div className="border border-ink/20 p-6">
          <p className="display text-[19px]">{en ? 'Your message is ready to send.' : 'رسالتك جاهزة للإرسال.'}</p>
          <p className="small mt-2">{en ? 'Choose how to send it. It opens in your own app with the text filled in.' : 'اختر طريقة الإرسال. ستفتح في تطبيقك والنص مكتوب جاهز.'}</p>
          <pre dir="auto" className="mt-4 max-h-44 overflow-auto whitespace-pre-wrap border-t border-ink/15 pt-4 text-[12.5px] leading-[1.9] text-ink/75">{body}</pre>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-solid">{en ? 'Send on WhatsApp' : 'إرسال عبر واتساب'}</a>
            <a href={mailto} className="btn-line">{en ? 'Send by email' : 'إرسال بالبريد'}</a>
            <button type="button" onClick={() => setReady(false)} className="text-[12px] text-ink/60 hover:text-copper">{en ? 'Edit' : 'تعديل'}</button>
          </div>
        </div>
      )}
    </form>
  );
}
