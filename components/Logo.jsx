import Link from 'next/link';

export function Mark({ size = 30, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M20 4v32" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 12h24" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 12l-4 9h8l-4-9z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M32 12l-4 9h8l-4-9z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4 21c0 2.2 1.8 4 4 4s4-1.8 4-4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M28 21c0 2.2 1.8 4 4 4s4-1.8 4-4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M13 36h14" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20" cy="6.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ className = '', markSize = 30, showEn = true }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`} aria-label="ميزان وشركاه — الصفحة الرئيسية">
      <span className="text-copper"><Mark size={markSize} /></span>
      <span className="leading-none">
        <span className="block display text-[25px] leading-none">ميزان وشركاه</span>
        {showEn && <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.26em] text-ink/40">Mizan &amp; Partners</span>}
      </span>
    </Link>
  );
}
