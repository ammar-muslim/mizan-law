import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return []}
export const metadata={title:'ملف المحامي'};
export default function Member(){notFound()}