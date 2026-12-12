'use client';
import { useEffect, useRef } from 'react';

export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add('is-in');
    // safety net: never leave content hidden if the observer never fires
    const timer = setTimeout(show, 1400 + delay);
    if (typeof IntersectionObserver === 'undefined') { show(); return () => clearTimeout(timer); }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { setTimeout(show, delay); io.unobserve(el); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
    io.observe(el);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, [delay]);
  return <Tag ref={ref} className={`reveal ${className}`}>{children}</Tag>;
}
