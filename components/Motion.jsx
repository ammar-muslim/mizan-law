'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll('main > section:not(.mizan-hero)'));
    const cleanups = [];
    const revealAll = () => sections.forEach((section) => {
      section.classList.remove('mizan-section-pending');
      section.classList.add('mizan-section-in');
    });
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('mizan-motion-ready');

    if (reduce || !('IntersectionObserver' in window)) {
      revealAll();
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove('mizan-section-pending');
          entry.target.classList.add('mizan-section-in');
          observer.unobserve(entry.target);
        });
      }, { rootMargin: '200px 0px 200px 0px', threshold: 0.01 });

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight + 200 && rect.bottom > -200) section.classList.add('mizan-section-in');
        else {
          section.classList.add('mizan-section-pending');
          observer.observe(section);
        }
      });
      const safety = window.setTimeout(revealAll, 2400);
      cleanups.push(() => { observer.disconnect(); window.clearTimeout(safety); });
    }
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);
  return null;
}