export const BASE = '/law-demo-corporate';
export const site = {
  name: 'ميزان وشركاه',
  nameEn: 'Mizan & Partners',
  legal: 'ميزان وشركاه للمحاماة والاستشارات القانونية',
  tagline: 'مشورة قانونية تُبنى على فهم السوق',
  phone: '+966 11 000 0000',
  email: 'hello@mizan.example',
  hours: 'الأحد – الخميس، ٩:٠٠ ص – ٦:٠٠ م',
  offices: [
    { city: 'الرياض', line: 'طريق الملك فهد، حي العليا', note: 'المكتب الرئيسي' },
    { city: 'جدة', line: 'شارع الأمير سلطان، حي الروضة', note: 'فرع' },
    { city: 'دبي', line: 'مركز دبي المالي العالمي', note: 'مكتب إقليمي' },
  ],
};
export function a(path) { return BASE + path; }
