'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { practices, sectors } from '../lib/data';

export default function QuickFind() {
  const router = useRouter();
  const [p, setP] = useState(practices[0].slug);
  const [s, setS] = useState(sectors[0].title);
  const [o, setO] = useState('الرياض');
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); router.push(`/practices/${p}`); }}
      className="grid gap-4 border border-ink/15 bg-ivory p-5 sm:grid-cols-4 sm:items-end"
    >
      <label className="block">
        <span className="eyebrow mb-2 block">نوع المسألة</span>
        <select value={p} onChange={(e) => setP(e.target.value)} className="w-full border border-ink/15 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-bronze">
          {practices.map((x) => <option key={x.slug} value={x.slug}>{x.title}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block">القطاع</span>
        <select value={s} onChange={(e) => setS(e.target.value)} className="w-full border border-ink/15 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-bronze">
          {sectors.map((x) => <option key={x.title}>{x.title}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block">المكتب</span>
        <select value={o} onChange={(e) => setO(e.target.value)} className="w-full border border-ink/15 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-bronze">
          <option>الرياض</option><option>جدة</option><option>دبي</option>
        </select>
      </label>
      <button type="submit" className="btn-primary w-full">اعرض المسار</button>
    </form>
  );
}
