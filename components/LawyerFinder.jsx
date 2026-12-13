'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { team } from '../lib/data';
import { practices } from '../lib/practices';
import { site } from '../lib/site';
import { ar } from '../lib/num';

const AREAS = ['الكل', ...practices.map((p) => p.title)];
const OFFICES = ['الكل', 'الرياض', 'جدة', 'دبي'];
const LANGS = ['الكل', 'العربية', 'الإنجليزية'];

export default function LawyerFinder() {
  const [area, setArea] = useState('الكل');
  const [office, setOffice] = useState('الكل');
  const [lang, setLang] = useState('الكل');

  const results = useMemo(() => team.filter((m) => {
    const areaOk = area === 'الكل' || (m.practiceKeys || []).includes(area) || m.focus.includes(area.split(' ')[0]);
    const officeOk = office === 'الكل' || (m.offices || []).includes(office);
    const langOk = lang === 'الكل' || (m.langs || '').includes(lang);
    return areaOk && officeOk && langOk;
  }), [area, office, lang]);

  const select = (value, set, options, label) => (
    <label className="block">
      <span className="label-ar mb-2 block">{label}</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => set(e.target.value)}
          className="w-full appearance-none border border-ink/25 bg-paper px-4 py-3 text-[13.5px] text-ink transition-colors hover:border-copper focus:border-copper focus:outline-none"
        >
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <span className="pointer-events-none absolute inset-y-0 start-auto end-3 flex items-center text-copper" aria-hidden>▾</span>
      </span>
    </label>
  );

  return (
    <div>
      <div className="grid gap-5 border border-ink/20 p-6 sm:grid-cols-3 sm:p-8">
        {select(area, setArea, AREAS, 'المجال')}
        {select(office, setOffice, OFFICES, 'المكتب')}
        {select(lang, setLang, LANGS, 'اللغة')}
      </div>

      <p className="mt-6 text-[12px] text-ink/60">
        {results.length === 0 ? 'لا يوجد شريك يطابق هذا الاختيار. فريق المجال يعمل عليه، ويمكن تحويلك إليه.' : `${ar(results.length, 1)} من الشركاء يطابقون اختيارك.`}
      </p>

      <div className="mt-4 border-t border-ink/20">
        {results.map((m) => (
          <div key={m.slug} className="lift grid items-baseline gap-x-8 gap-y-3 border-b border-ink/15 py-6 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <Link href={`/team/${m.slug}`} className="display text-[clamp(1.25rem,2vw,1.7rem)] hover:text-copper">{m.name}</Link>
              <p className="mt-1 text-[12.5px] text-ink/65">{m.role} · {m.focus}</p>
            </div>
            <p className="text-[12.5px] leading-[1.9] text-ink/70 sm:col-span-3">{m.offices.join(' · ')}</p>
            <p className="text-[12.5px] leading-[1.9] text-ink/70 sm:col-span-2">{m.langs}</p>
            <div className="sm:col-span-2 sm:text-end">
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('استفسار: ' + (area === 'الكل' ? 'استشارة' : area))}`} className="text-[12px] text-copper hover:underline">راسل المكتب</a>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-[70ch] text-[13px] leading-[2] text-ink/70">
        الشريكان يقودان المكتب، ويعمل معهما أكثر من ثلاثين محاميًا ومستشارًا في المجالات الثمانية. إذا لم يظهر لك شريك في مجال معيّن، اكتب المسألة في ثلاث جمل وسنوجّهك إلى المحامي المسؤول عن الملف.
      </p>
    </div>
  );
}
