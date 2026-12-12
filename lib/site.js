export const BASE = '/mizan-law';
export const WA = 'https://wa.me/201029167957?text=' + encodeURIComponent('السلام عليكم، أرغب في الاستفسار عن استشارة قانونية.');
export const site = {
  name: 'ميزان وشركاه',
  en: 'MIZAN & PARTNERS',
  legal: 'ميزان وشركاه للمحاماة والاستشارات القانونية',
  founded: '١٩٩٨',
  phone: '+966 11 480 2210',
  phoneHref: '+966114802210',
  email: 'ammarsbus@gmail.com',
  hours: 'الأحد – الخميس، ٩:٠٠ ص – ٦:٠٠ م',
  offices: [
    { city: 'الرياض', en: 'RIYADH', line: 'برج المؤيد، طريق الملك فهد، حي العليا', note: 'المكتب الرئيسي', tel: '+966 11 480 2210' },
    { city: 'جدة', en: 'JEDDAH', line: 'مركز النخيل، شارع الأمير سلطان، حي الروضة', note: 'فرع', tel: '+966 12 606 1170' },
    { city: 'دبي', en: 'DUBAI', line: 'برج جيت أفينيو، مركز دبي المالي العالمي', note: 'مكتب إقليمي', tel: '+971 4 401 9900' },
  ],
};
export function img(name) { return `${BASE}/images/${name}.jpg`; }
