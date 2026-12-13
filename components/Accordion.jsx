'use client';
import { useState } from 'react';

export default function Accordion({ items, className = '' }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className={`border-t border-ink/20 ${className}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-ink/15">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-start"
            >
              <span className="display text-[19px] leading-[1.6]">{f.q}</span>
              <span className={`mt-1 shrink-0 text-copper transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} aria-hidden>+</span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,.84,.44,1)]"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] pb-6 text-[15px] leading-[2] text-ink/80">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
