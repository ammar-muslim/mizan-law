'use client';
import Link from 'next/link';
import { practices } from '../lib/practices';

export default function PracticeIndex({ items = practices }) {
  return (
    <div className="w-full">
      {items.map((p) => (
        <Link key={p.slug} href={`/practices/${p.slug}`} className="idx-row group">
          <span className="num idx-n text-[13px]">{p.no}</span>
          <span className="block">
            <span className="idx-top">
              <span className="idx-title display block text-[clamp(1.3rem,2.3vw,1.95rem)]">{p.title}</span>
              <span className="idx-dots hidden sm:block" aria-hidden />
            </span>
            <span className="idx-sub">
              <span className="mt-2 block max-w-2xl text-[12.5px] leading-[1.9] text-ink/65">{p.tagline}</span>
            </span>
          </span>
          <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/50 sm:block">{p.en}</span>
        </Link>
      ))}
    </div>
  );
}
