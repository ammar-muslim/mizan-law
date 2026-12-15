export const BASE='/mizan-law';
export const WA='https://wa.me/201029167957?text='+encodeURIComponent('مرحبًا، وصلت لموقع ميزان وشركاه وأرغب في الاستفسار عن خدمة قانونية.');
export const site={
 name:'ميزان وشركاه',
 en:'MIZAN & PARTNERS',
 legal:'ميزان وشركاه للمحاماة والاستشارات القانونية',

 email:'ammarsbus@gmail.com',
 hours:'المواعيد بالتنسيق المسبق',
};
export function img(name){const file=/\\.[a-z0-9]+$/i.test(name)?name:`${name}.jpg`;return `${BASE}/images/${file}`;}
