export const BASE='/mizan-law';
export const WA='https://wa.me/201029167957?text='+encodeURIComponent('مرحبًا، وصلت لموقع ميزان وشركاه وأرغب في الاستفسار عن خدمة قانونية.');
export const site={
 name:'ميزان وشركاه',
 en:'MIZAN & PARTNERS',
 legal:'ميزان وشركاه للمحاماة والاستشارات القانونية',
 founded:'غير محدد — بيانات تجريبية',
 email:'ammarsbus@gmail.com',
 hours:'تُحدد ساعات العمل بعد اعتماد بيانات المكتب',
 offices:[
  {city:'الرياض',en:'RIYADH',line:'يُضاف العنوان المعتمد بعد التحقق',note:'موقع توضيحي — ليس عنوانًا فعليًا',coords:'',map:'https://www.google.com/maps/search/?api=1&query=Riyadh+Saudi+Arabia'},
  {city:'جدة',en:'JEDDAH',line:'يُضاف العنوان المعتمد بعد التحقق',note:'موقع توضيحي — ليس عنوانًا فعليًا',coords:'',map:'https://www.google.com/maps/search/?api=1&query=Jeddah+Saudi+Arabia'},
  {city:'دبي',en:'DUBAI',line:'يُضاف العنوان المعتمد بعد التحقق',note:'موقع توضيحي — ليس عنوانًا فعليًا',coords:'',map:'https://www.google.com/maps/search/?api=1&query=Dubai+United+Arab+Emirates'}
 ]
};
export function img(name){return `${BASE}/images/${name}.jpg`;}
