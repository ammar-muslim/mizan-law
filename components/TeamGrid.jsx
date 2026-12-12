'use client';
import { useState } from 'react';
import Link from 'next/link';
import { team } from '../lib/data';

export default function TeamGrid() {
  const [q, setQ] = useState('');
  const [role, setRole] = useState('الكل');
  const roles = ['الكل', ...Array.from(new Set(team.map((m) => m.practice.split(' و')[0])))];
  const list = team.filter((m) => {
    const okQ = q.trim() === '' || (m.name + m.practice + m.focus.join(' ')).includes(q.trim());
    const okR = role === 'الكل' || m.practice.includes(role);
    return okQ && okR;
  });
  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 border border-ink/10 p-4 sm:flex-row sm:items-center">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث بالاسم أو المجال…"
          className="w-full border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-bronze sm:w-72"
        />
        <div className="flex flex-wrap gap-2">
          {roles.slice(0, 6).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`border px-3 py-1.5 text-[12px] transition ${role === r ? 'border-bronze bg-bronze text-white' : 'border-ink/15 text-ink/60 hover:border-ink/40'}`}
            >{r}</button>
          ))}
        </div>
        <span className="num text-[11px] text-slate2 sm:ms-auto">{list.length} من {team.length}</span>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((m) => (
          <Link key={m.slug} href={`/team/${m.slug}`} className="group">
            <div className="mb-4 grid aspect-[4/5] place-items-center border border-ink/10 bg-ivory2 transition group-hover:border-bronze/60">
              <span className="font-display text-4xl text-ink/40">{m.initials}</span>
            </div>
            <h3 className="font-display text-lg group-hover:text-bronze">{m.name}</h3>
            <p className="text-[12.5px] text-slate2">{m.role}</p>
            <p className="mt-1 text-[11.5px] text-ink/45">{m.practice}</p>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="py-16 text-center text-sm text-slate2">لا يوجد محامٍ مطابق. جرّب كلمة أخرى.</p>}
    </div>
  );
}
