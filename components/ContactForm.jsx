'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="border border-ink/20 p-10">
        <p className="display text-[24px] mb-3">وصلنا طلبك.</p>
        <p className="small">في الموقع الفعلي يصلك رد من محامٍ مسؤول خلال يوم عمل. هذا نموذج تصميمي، ولم تُرسل البيانات إلى أي جهة.</p>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
          <span className="label-ar mb-2 block">الاسم</span>
          <input required className="w-full bg-transparent text-[15px] text-ink caret-copper outline-none placeholder:text-ink/35" placeholder="الاسم الكامل" />
        </label>
        <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
          <span className="label-ar mb-2 block">الجوال أو البريد</span>
          <input required className="w-full bg-transparent text-[15px] text-ink caret-copper outline-none placeholder:text-ink/35" placeholder="للتواصل" />
        </label>
      </div>
      <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
        <span className="label-ar mb-2 flex items-center justify-between">المسألة<span className="text-copper" aria-hidden="true">⌄</span></span>
        <select className="w-full appearance-none bg-transparent text-[15px] text-ink caret-copper outline-none">
          <option value="">اختر المجال</option>
          <option>شركات وتجاري</option><option>اندماج واستحواذ</option><option>تحكيم</option><option>تقاضي ومنازعات</option>
          <option>عمل وتوظيف</option><option>عقارات وإنشاءات</option><option>أنظمة وامتثال</option><option>ملكية فكرية</option>
        </select>
      </label>
      <label className="block border-b border-ink/25 pb-2 transition-colors focus-within:border-copper">
        <span className="label-ar mb-2 block">المسألة في ثلاث جمل</span>
        <textarea required rows={4} className="w-full resize-none bg-transparent text-[15px] leading-[2] text-ink caret-copper outline-none placeholder:text-ink/35" placeholder="ما القرار الذي تحتاجه؟" />
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn-solid w-full sm:w-auto">إرسال الطلب</button>
        <p className="text-[11.5px] text-ink/65">نموذج تجريبي لا يُرسل بيانات إلى أي جهة.</p>
      </div>
    </form>
  );
}
