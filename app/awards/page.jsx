import Link from 'next/link';
export const metadata={title:'معايير العمل', alternates: { canonical: 'https://ammar-muslim.github.io/mizan-law/awards/' } };
const principles=[
 ['وضوح التكليف','تحديد المسألة والمخرجات والمسؤوليات والأتعاب قبل بدء العمل.'],
 ['قراءة الوقائع','فحص المستندات وما ينقص من معلومات قبل تكوين الرأي.'],
 ['تقييم الخيارات','شرح البدائل والمخاطر والآثار المحتملة دون ضمان نتيجة.'],
 ['سرية المعلومات','التعامل مع معلومات العميل ضمن نطاق التكليف والقنوات المتفق عليها.'],
 ['تواصل منظم','تحديد آلية تحديث العميل ومتى يحتاج القرار إلى تدخله.'],
 ['مراجعة المخرجات','مراجعة الصياغات والمستندات واتساقها مع نطاق العمل.']
];
export default function Standards(){return <><section className="shell pt-12 lg:pt-16"><p className="label">WORKING PRINCIPLES</p><h1 className="h1 mt-8">معايير العمل<br/>من أول خطوة.</h1><p className="lede mt-6 max-w-2xl">مبادئ عملية تنظّم قراءة الملف والتواصل والمخرجات، وتساعد على معرفة ما يمكن توقعه من كل تكليف.</p></section><section className="shell mt-14 mb-16"><div className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">{principles.map(([title,body],i)=><article className="mizan-role-card min-h-[210px]" key={title}><span>0{i+1}</span><h2>{title}</h2><p>{body}</p></article>)}</div><div className="mt-12 flex flex-wrap items-center gap-6"><Link href="/contact" className="btn-solid">ناقش مسألتك</Link><Link href="/practices" className="btn-line">استكشف المجالات <span>↖</span></Link></div></section></>}