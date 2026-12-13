'use client';
import { useState } from 'react';

export default function ContactForm({ en = false }) {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="border border-ink/20 p-10">
        <p className="display text-[24px] mb-3">{en ? 'Request received.' : 'وصلنا طلبك.'}</p>
        <p className="small">{en ? 'A responsible lawyer will review it and reply within one business day.' : 'سيراجع طلبك محامٍ مسؤول، ونعود إليك خلال يوم عمل واحد.'}</p>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
          <span className="label-ar mb-2 block">{en ? 'Name' : 'الاسم'}</span>
          <input required className="w-full bg-transparent text-[15px] text-ink caret-copper outline-none placeholder:text-ink/35" placeholder={en ? 'Full name' : 'الاسم الكامل'} />
        </label>
        <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
          <span className="label-ar mb-2 block">{en ? 'Phone or email' : 'الجوال أو البريد'}</span>
          <input required className="w-full bg-transparent text-[15px] text-ink caret-copper outline-none placeholder:text-ink/35" placeholder={en ? 'How we reach you' : 'للتواصل'} />
        </label>
      </div>
      <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
        <span className="label-ar mb-2 flex items-center justify-between">{en ? 'Matter' : 'المسألة'}<span className="text-copper" aria-hidden="true">⌄</span></span>
        <select className="w-full appearance-none bg-transparent text-[15px] text-ink caret-copper outline-none">
          <option value="">{en ? 'Choose an area' : 'اختر المجال'}</option>
          <option>{en ? 'Corporate & commercial' : 'شركات وتجاري'}</option><option>{en ? 'Mergers & acquisitions' : 'اندماج واستحواذ'}</option><option>{en ? 'Arbitration' : 'تحكيم'}</option><option>{en ? 'Litigation' : 'تقاضي ومنازعات'}</option>
          <option>{en ? 'Employment' : 'عمل وتوظيف'}</option><option>{en ? 'Real estate & construction' : 'عقارات وإنشاءات'}</option><option>{en ? 'Regulatory & compliance' : 'أنظمة وامتثال'}</option><option>{en ? 'Intellectual property' : 'ملكية فكرية'}</option>
        </select>
      </label>
      <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
        <span className="label-ar mb-2 block">{en ? 'The matter in three sentences' : 'المسألة في ثلاث جمل'}</span>
        <textarea required rows={4} className="w-full resize-none bg-transparent text-[15px] leading-[2] text-ink caret-copper outline-none placeholder:text-ink/35" placeholder={en ? 'What decision do you need?' : 'ما القرار الذي تحتاجه؟'} />
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn-solid w-full sm:w-auto">{en ? 'Send request' : 'إرسال الطلب'}</button>
        <p className="text-[11.5px] text-ink/65">{en ? 'We reply within one business day. Your details are not shared outside the firm.' : 'نرد خلال يوم عمل واحد. بياناتك لا تُشارك مع أي جهة خارج المكتب.'}</p>
      </div>
    </form>
  );
}
