export const BASE = '/mizan-law';
export const WA = 'https://wa.me/201029167957?text=' + encodeURIComponent('مرحبًا، وصلت لموقع ميزان وشركاه وعايز أستفسر عن خدمة من خدمات المكتب.');
export const site = {
  name: 'ميزان وشركاه',
  en: 'MIZAN & PARTNERS',
  legal: 'ميزان وشركاه للمحاماة والاستشارات القانونية',
  founded: '١٩٩٨',
  email: 'ammarsbus@gmail.com',
  hours: 'الأحد – الخميس، ٩:٠٠ ص – ٦:٠٠ م',
  offices: [
    { city: 'الرياض', en: 'RIYADH', line: 'برج المؤيد، طريق الملك فهد، حي العليا، الدور ١٤', note: 'المكتب الرئيسي', coords: '24.6934° شمالًا، 46.6870° شرقًا', map: 'https://www.openstreetmap.org/?mlat=24.6934&mlon=46.6870#map=17/24.6934/46.6870' },
    { city: 'جدة', en: 'JEDDAH', line: 'مركز النخيل، شارع الأمير سلطان، حي الروضة، الدور ٩', note: 'فرع', coords: '21.5690° شمالًا، 39.1520° شرقًا', map: 'https://www.openstreetmap.org/?mlat=21.5690&mlon=39.1520#map=17/21.5690/39.1520' },
    { city: 'دبي', en: 'DUBAI', line: 'برج جيت أفينيو، مركز دبي المالي العالمي، الدور ١١', note: 'مكتب إقليمي', coords: '25.2120° شمالًا، 55.2790° شرقًا', map: 'https://www.openstreetmap.org/?mlat=25.2120&mlon=55.2790#map=17/25.2120/55.2790' },
  ],
};
export function img(name) { return `${BASE}/images/${name}.jpg`; }
