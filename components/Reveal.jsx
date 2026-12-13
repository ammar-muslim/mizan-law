'use client';
import { useEffect, useRef } from 'react';

export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      el.classList.add('is-in');
      return;
    }
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      el.classList.remove('reveal-pending');
      el.classList.add('is-in');
      observer.disconnect();
      window.clearTimeout(fallback);
    };
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        window.setTimeout(show, delay);
      }
    }, { rootMargin: '180px 0px 180px 0px', threshold: 0.01 });
    el.classList.add('reveal-pending');
    observer.observe(el);
    const fallback = window.setTimeout(show, 2200 + delay);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [delay]);
  return <Tag ref={ref} className={`reveal ${className}`}>{children}</Tag>;
}