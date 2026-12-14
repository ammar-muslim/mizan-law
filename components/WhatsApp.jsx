'use client';
import { useId, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WA } from '../lib/site';

const PREVIEW_MESSAGE = "مرحبًا، وصلت لموقع ميزان وشركاه وأرغب في الاستفسار عن مسألة قانونية. ما المعلومات المطلوبة لتحديد الخطوة المناسبة؟";

function Preview({ id, onClose }) {
  return (
    <div id={id} role="dialog" aria-label="معاينة رسالة واتساب" className="w-[min(340px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-ink/15 bg-[#f0ece3] text-[#202b28] shadow-2xl">
      <div className="flex items-center gap-3 bg-[#123b34] px-4 py-3 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 font-serif text-sm">م</span>
        <span className="min-w-0 flex-1"><b className="block text-sm">ميزان وشركاه</b><small className="block text-[10px] text-white/70">معاينة توضيحية للمحادثة</small></span>
        <button type="button" onClick={onClose} aria-label="إغلاق المعاينة" className="grid h-8 w-8 place-items-center rounded-full text-white/80 hover:bg-white/15">×</button>
      </div>
      <div className="space-y-3 p-3">
        <p className="mx-auto w-fit rounded-full bg-white/80 px-3 py-1 text-[10px] text-[#59645f]">رسالة مقترحة لبدء التواصل</p>
        <div className="ms-auto max-w-[88%] rounded-xl rounded-se-sm bg-[#d9fdd3] px-3 py-2 text-[12px] leading-[1.8] shadow-sm">
          {PREVIEW_MESSAGE}
          <span className="mt-1 block text-end text-[9px] text-[#68806f]">معاينة فقط · لم تُرسل بعد</span>
        </div>
        <p className="text-center text-[10px] leading-[1.7] text-[#68716d]">يمكنك تعديل الرسالة داخل واتساب قبل إرسالها.</p>
        <a href={WA} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center rounded-full bg-[#123b34] px-4 text-[13px] font-bold text-white no-underline transition hover:bg-[#1c5146]">فتح واتساب ومتابعة الرسالة</a>
      </div>
    </div>
  );
}

export default function WhatsApp({ variant = 'fixed', en }) {
  const path = usePathname() || '';
  const isEn = typeof en === 'boolean' ? en : path.startsWith('/en');
  const id = useId();
  const [open, setOpen] = useState(false);

  if (variant === 'inline') {
    return (
      <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-quiet">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L4 20.4l1.4-4A8.4 8.4 0 1 1 20.5 11.6Z" />
          <path d="M8.7 9.2c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.6 1.4c.1.2 0 .4-.1.5l-.4.4c-.1.1-.2.3-.1.5.2.4.9 1.4 1.9 1.8.2.1.4.1.5-.1l.4-.5c.1-.1.3-.2.5-.1l1.4.7c.2.1.3.2.3.4 0 .5-.2 1.1-.6 1.4-.4.3-1 .4-1.6.2-1.2-.4-2.5-1.2-3.4-2.3-.8-1-1.3-2-1.4-2.7 0-.6.1-1.1.2-1.4Z" />
        </svg>
        {isEn ? 'WhatsApp' : 'واتساب'}
      </a>
    );
  }

  const closeOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  return (
    <div className="fixed bottom-5 end-5 z-50" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={closeOnBlur}>
      <div className={'absolute bottom-full end-0 mb-3 transition duration-200 ' + (open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0')}>
        <Preview id={id} onClose={() => setOpen(false)} />
      </div>
      <button type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={id} onClick={() => setOpen(true)} aria-label={isEn ? 'Preview WhatsApp message' : 'معاينة رسالة واتساب'} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-[#123b34] text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#1c5146]">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M8.5 9.2c.2 2.8 2.1 4.8 4.9 5.3"/></svg>
      </button>
    </div>
  );
}
