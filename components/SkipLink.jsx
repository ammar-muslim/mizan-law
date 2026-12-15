'use client';

import { usePathname } from 'next/navigation';

export default function SkipLink() {
  const pathname = usePathname() || '';
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  return <a href="#main" className="skip-link">{isEnglish ? 'Skip to content' : 'تجاوز إلى المحتوى'}</a>;
}
