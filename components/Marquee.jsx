'use client';
import { useEffect, useRef } from 'react';

export default function Marquee({ items, speed = 46, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) el.classList.add('marquee-static');
  }, []);
  const row = (
    <span className="marquee-row" aria-hidden="true">
      {items.map((t, i) => (
        <span key={i} className="marquee-item">
          <span className="marquee-dot" />
          {t}
        </span>
      ))}
    </span>
  );
  return (
    <div ref={ref} className={`marquee ${className}`} style={{ '--marquee-speed': `${speed}s` }}>
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
