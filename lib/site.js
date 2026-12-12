export const BASE = '/mizan-law';
export const WA = 'https://wa.me/201029167957?text=' + encodeURIComponent('مرحبًا، بشوف النموذج التصميمي لموقع ميزان وشركاه، وعايز أستفسر عن التصميم.');
export const site = {
  name: 'ميزان وشركاه',
  en: 'MIZAN & PARTNERS',
  legal: 'ميزان وشركاه للمحاماة والاستشارات القانونية',
  founded: '١٩٩٨',
  email: 'ammarsbus@gmail.com',
  hours: 'الأحد – الخميس، ٩:٠٠ ص – ٦:٠٠ م',
  offices: [
    { city: 'الرياض', en: 'RIYADH', line: 'برج المؤيد، طريق الملك فهد، حي العليا', note: 'المكتب الرئيسي' },
    { city: 'جدة', en: 'JEDDAH', line: 'مركز النخيل، شارع الأمير سلطان، حي الروضة', note: 'فرع' },
    { city: 'دبي', en: 'DUBAI', line: 'برج جيت أفينيو، مركز دبي المالي العالمي', note: 'مكتب إقليمي' },
  ],
};
export function img(name) { return `${BASE}/images/${name}.jpg`; }
