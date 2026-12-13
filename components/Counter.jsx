'use client';
import { useEffect, useRef, useState } from 'react';
import { ar } from '../lib/num';

const toEn = (s) => s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

export default function Counter({ value, suffix = '', className = '', duration = 1600 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const target = parseInt(toEn(value).replace(/[^0-9]/g, ''), 10) || 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') { setN(target); return; }
    let raf = 0;
    let started = false;
    const run = () => {
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) { started = true; run(); io.unobserve(el); }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    const fallback = setTimeout(() => { if (!started) { started = true; setN(target); } }, 2600);
    return () => { clearTimeout(fallback); cancelAnimationFrame(raf); io.disconnect(); };
  }, [target, duration]);

  return <span ref={ref} className={className}>{ar(n, 1)}{suffix}</span>;
}
