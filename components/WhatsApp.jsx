'use client';
import { usePathname } from 'next/navigation';
import { WA } from '../lib/site';

export default function WhatsApp({ variant = 'fixed', en }) {
  const path = usePathname() || '';
  const isEn = typeof en === 'boolean' ? en : path.startsWith('/en');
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
  return (
    <a
      href={WA}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isEn ? 'Contact us on WhatsApp' : 'تواصل عبر واتساب'}
      className="group fixed bottom-6 end-6 z-40 hidden items-center gap-3 sm:flex border border-ink/25 bg-paper/95 px-4 py-3 shadow-[0_10px_30px_-12px_rgba(14,27,42,.35)] backdrop-blur transition-colors hover:border-copper hover:bg-ink"
    >
      <span className="text-copper transition-colors group-hover:text-paper">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L4 20.4l1.4-4A8.4 8.4 0 1 1 20.5 11.6Z" />
          <path d="M8.7 9.2c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.6 1.4c.1.2 0 .4-.1.5l-.4.4c-.1.1-.2.3-.1.5.2.4.9 1.4 1.9 1.8.2.1.4.1.5-.1l.4-.5c.1-.1.3-.2.5-.1l1.4.7c.2.1.3.2.3.4 0 .5-.2 1.1-.6 1.4-.4.3-1 .4-1.6.2-1.2-.4-2.5-1.2-3.4-2.3-.8-1-1.3-2-1.4-2.7 0-.6.1-1.1.2-1.4Z" />
        </svg>
      </span>
      <span className="text-[12px] text-ink/80 transition-colors group-hover:text-paper">{isEn ? 'WhatsApp' : 'واتساب'}</span>
    </a>
  );
}
