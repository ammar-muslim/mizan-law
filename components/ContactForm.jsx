'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="border border-bronze/40 bg-white p-8">
        <h3 className="mb-2 font-display text-xl">شكرًا، وصلنا طلبك.</h3>
        <p className="text-[13.5px] leading-[1.9] text-slate2">
          في الموقع الفعلي يصلك رد من محامٍ مسؤول خلال يوم عمل. هذا نموذج تصميمي، ولم تُرسل البيانات
          إلى أي جهة.
        </p>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] text-slate2">الاسم</span>
          <input required className="w-full border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-bronze" />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] text-slate2">الجوال أو البريد</span>
          <input required className="w-full border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-bronze" />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-[12px] text-slate2">نوع المسألة</span>
        <select className="w-full border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-bronze">
          <option>شركات وتجاري</option>
          <option>منازعة أو تحكيم</option>
          <option>عقارات وإنشاءات</option>
          <option>عمل وتوظيف</option>
          <option>أحوال شخصية وتركات</option>
          <option>غير ذلك</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-[12px] text-slate2">المسألة في ثلاث جمل</span>
        <textarea required rows={5} className="w-full border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-bronze" />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto">إرسال الطلب</button>
      <p className="text-[11.5px] text-ink/45">نموذج تجريبي لا يُرسل بيانات إلى أي جهة.</p>
    </form>
  );
}
