'use client';
import { useEffect } from 'react';

export default function LangSync({ lang = 'en', dir = 'ltr' }) {
  useEffect(() => {
    const html = document.documentElement;
    const prevLang = html.getAttribute('lang');
    const prevDir = html.getAttribute('dir');
    html.setAttribute('lang', lang);
    html.setAttribute('dir', dir);
    return () => {
      if (prevLang) html.setAttribute('lang', prevLang);
      if (prevDir) html.setAttribute('dir', prevDir);
    };
  }, [lang, dir]);
  return null;
}
