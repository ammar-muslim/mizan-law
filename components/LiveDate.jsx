'use client';
import { useEffect, useState } from 'react';

const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export default function LiveDate({ en = false }) {
  const [txt, setTxt] = useState('');
  useEffect(() => {
    const d = new Date();
    setTxt(en
      ? `${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}`
      : `${days[d.getDay()]} ${arNum(d.getDate())} ${months[d.getMonth()]}`);
  }, [en]);
  if (!txt) return null;
  return <span suppressHydrationWarning>{txt}</span>;
}
