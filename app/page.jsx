import Link from 'next/link';
import { img, site } from '../lib/site';
import { practices } from '../lib/practices';
import { articles, stats } from '../lib/data';
import Counter from '../components/Counter';
import Marquee from '../components/Marquee';
import Parallax from '../components/Parallax';
import PracticeIndex from '../components/PracticeIndex';
import CasePath from '../components/CasePath';
import ScrollStory from '../components/ScrollStory';
import Reveal from '../components/Reveal';
import WhatsApp from '../components/WhatsApp';

export default function Home() {
  return (
    <>
      <section className="mizan-hero">
        <div className="mizan-hero__inner shell">
          <div className="mizan-hero__top">
            <p className="label">LEGAL COUNSEL — RIYADH · JEDDAH · DUBAI</p>
            <p className="label-ar">منذ ١٩٩٨</p>
          </div>
          <div className="mizan-hero__grid">
            <div className="mizan-hero__copy">
              <span className="mizan-kicker"><i /> ميزان وشركاه للمحاماة والاستشارات القانونية</span>
              <h1 className="mizan-title">
                <span>قراراتك</span>
                <span>تحتاج إلى <em>رؤية.</em></span>
                <span className="mizan-title__last">ونحن نرى ما وراء النص.</span>
              </h1>
              <p className="mizan-lede">نعمل مع مجالس الإدارة والمساهمين والمستثمرين على المعاملات والمنازعات والامتثال. نربط الرأي القانوني بالقرار التجاري، ونوضح لك الخيارات قبل أن تتحول إلى التزامات.</p>
              <div className="mizan-hero__actions">
                <Link href="/contact" className="mizan-btn">اطلب استشارة <span>↖</span></Link>
                <WhatsApp variant="inline" />
              </div>
              <div className="mizan-hero__meta">
                <span>الرياض · جدة · دبي</span><span>استشارات بالعربية والإنجليزية</span>
              </div>
            </div>
            <div className="mizan-hero__visual">
              <div className="mizan-hero__image">
                <img src={img('hero')} alt="مساحة معمارية حديثة تعكس الطابع المؤسسي للمكتب" />
                <span className="mizan-hero__image-label">MIZAN & PARTNERS / 1998</span>
              </div>
              <div className="mizan-hero__seal"><span>ميزان</span><b>ثقة · وضوح · أثر</b></div>
              <div className="mizan-hero__note"><span>01 / 03</span><span>منهج قانوني برؤية تجارية</span></div>
            </div>
          </div>
          <div className="mizan-hero__bottom">
            <span>قانون يفهم الأعمال</span><span>معاملات — منازعات — امتثال</span><span>اسحب لاكتشاف خدماتنا ↓</span>
          </div>
        </div>
      </section>

      <section className="shell mt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3"><p className="label">Contents</p></div>
          <div className="lg:col-span-9">
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { n: '٠١', t: 'المجالات', d: 'ثمانية مجالات، كل مجال بفريق يعرفه من الداخل.', h: '/practices' },
                { n: '٠٢', t: 'الفريق', d: 'شريكان، وأكثر من ثلاثين محاميًا ومستشارًا.', h: '/team' },
                { n: '٠٣', t: 'مقالات', d: 'ما نراه في الملفات، مكتوبًا بعمق.', h: '/insights' },
                { n: '٠٤', t: 'عن المكتب', d: 'منهج العمل، المكاتب، والتاريخ.', h: '/about' },
              ].map((x) => (
                <Link key={x.n} href={x.h} className="group border-t border-ink/20 pt-4">
                  <span className="num block text-[15px]">{x.n}</span>
                  <span className="mt-3 block display text-[19px] transition-colors group-hover:text-copper">{x.t}</span>
                  <span className="mt-2 block text-[12.5px] leading-[1.9] text-ink/65">{x.d}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="h2">
                المكتب ليس مجموعة نصوص.
                <span className="block text-ink/50">هو طريقة في قراءة الملف.</span>
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={120}>
              <p className="body mb-6">
                نتعامل مع المسألة القانونية كجزء من قرار تجاري: نقرأ الوقائع والوثائق، نحدد الخيارات،
                ونكتب ما يترتب على كل خيار قبل أن نوصي بواحد. المذكرة التي لا تساعدك على اتخاذ قرار
                ليست مذكرة جيدة، حتى لو كانت صحيحة.
              </p>
              <p className="body">
                نعمل بالعربية والإنجليزية، ونرافق التكليف من الصياغة الأولى حتى التنفيذ، مع محامٍ
                مسؤول واحد يعرف ملفك من الداخل ويجيب على أسئلتك.
              </p>
              <div className="mt-10 grid gap-x-8 gap-y-6 border-t border-ink/15 pt-8 sm:grid-cols-2">
                {[
                  ['استقلال في التقييم', 'نقول رأينا كما نراه، ونوضح أساسه.'],
                  ['وضوح في النطاق', 'لكل تكليف نطاق مكتوب ومسؤول ومدة.'],
                  ['سرية بلا استثناء', 'لا يُناقش ملف عميل خارج فريق التكليف.'],
                  ['تنفيذ لا ينتظر', 'المستجدات الجوهرية تصلك دون سؤال.'],
                ].map(([t, d]) => (
                  <div key={t}>
                    <p className="h4">{t}</p>
                    <p className="small mt-1.5">{d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mizan-story-section">
        <div className="shell">
          <div className="mizan-story-heading"><div><p className="label mb-4">HOW WE THINK & WORK</p><h2 className="h2">من السؤال إلى النتيجة.</h2></div><p>منهج واضح يتحرك مع ملفك، خطوة بخطوة. مرّر لتتعرف على ما يحدث في كل مرحلة وما الذي تحصل عليه.</p></div>
          <ScrollStory />
        </div>
      </section>

      <section id="index" className="mt-24 border-y border-ink/15 bg-white/40">
        <div className="shell py-16 lg:py-20">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="label mb-4">Index of Practice</p>
              <h2 className="h2">فهرس المجالات</h2>
            </div>
            <p className="hidden max-w-[18rem] text-[12.5px] leading-[1.9] text-ink/65 sm:block">
              ثمانية مجالات مرتبة كما تُقرأ في فهرس كتاب: الرقم، ثم العنوان، ثم ما يميزه.
            </p>
          </div>
          <PracticeIndex />
        </div>
      </section>

      <section className="shell mt-16">
        <div className="grid grid-cols-2 gap-y-10 border-b border-ink/15 pb-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="px-1">
              <p className="num text-[44px] leading-none"><Counter value={s.k.replace(/[+٪]/g, '')} suffix={s.k.includes('+') ? '+' : s.k.includes('٪') ? '٪' : ''} /></p>
              <p className="mt-3 text-[12px] text-ink/65">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 border-y border-ink/15 py-4">
        <Marquee
          items={[
            'Chambers Global ٢٠٢٦ — نطاق ١ في الشركات والصفقات',
            ...articles.map((a) => `${a.kicker} · ${a.title}`),
            'Legal 500 EMEA ٢٠٢٦ — نطاق ٢ في التحكيم',
            'مكتب ثالث في دبي منذ ٢٠١٩',
            'IFLR1000 ٢٠٢٥ — مكتب مُصنّف في أسواق المال',
          ]}
          speed={54}
          className="text-[12.5px] text-ink/70"
        />
      </section>

      <section className="shell mt-16">
        <div className="border-t border-ink/20 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label">Closed Files</p>
              <p className="h3 mt-3 max-w-xl">ثلاثة ملفات كما أُغلقت: النوع، والحجم، والمدة، والنتيجة.</p>
            </div>
            <Link href="/cases" className="btn-line">دراسات الحالة</Link>
          </div>
          <div className="mt-8 grid gap-px bg-ink/15 sm:grid-cols-3">
            <div className="bg-paper p-6">
              <p className="num text-[26px] leading-none">٧٨٪</p>
              <p className="mt-3 text-[12.5px] text-ink/70">من مطالب التحكيم في ملف إنشاءات حُكم بها لصالح العميل</p>
            </div>
            <div className="bg-paper p-6">
              <p className="num text-[26px] leading-none">٩٪</p>
              <p className="mt-3 text-[12.5px] text-ink/70">خفض في ثمن صفقة استحواذ بعد فحص نافٍ للجهالة</p>
            </div>
            <div className="bg-paper p-6">
              <p className="num text-[26px] leading-none">٧ أشهر</p>
              <p className="mt-3 text-[12.5px] text-ink/70">لتسوية نزاع مساهمين بدل مسار تقاضٍ أطول</p>
            </div>
          </div>
          <figure className="mt-10 max-w-3xl border-s-2 border-copper ps-6">
            <blockquote className="text-[17px] leading-[1.95] text-ink/85">«كنت متوقع مذكرة من ستين صفحة. وصلتني ورقة واحدة تقول لي أعمل إيه الاثنين الصبح، وتحتها الدليل.»</blockquote>
            <figcaption className="mt-3 text-[11.5px] text-ink/65">المدير القانوني · شركة تقنية، الرياض</figcaption>
          </figure>
        </div>
      </section>

      <section className="shell mt-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="label mb-4">Notes</p>
            <h2 className="h2">ما نكتبه</h2>
          </div>
          <Link href="/insights" className="btn-quiet">كل المقالات ←</Link>
        </div>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Link href={`/insights/${articles[0].slug}`} className="group block">
              <div className="aspect-[16/10] overflow-hidden bg-ink/5">
                <img src={img('library')} alt="" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
              </div>
              <div className="mt-6">
                <p className="label mb-3">{articles[0].kicker} · {articles[0].date}</p>
                <h3 className="h3 max-w-xl transition-colors group-hover:text-copper">{articles[0].title}</h3>
                <p className="body mt-3 max-w-xl">{articles[0].excerpt}</p>
              </div>
            </Link>
          </Reveal>
          <div className="lg:col-span-3 lg:col-start-10">
            {articles.slice(1).map((a, i) => (
              <Reveal key={a.slug} delay={i * 100}>
                <Link href={`/insights/${a.slug}`} className="group block border-t border-ink/20 py-7">
                  <p className="label mb-3">{a.kicker} · {a.date}</p>
                  <h3 className="display text-[20px] leading-[1.5] transition-colors group-hover:text-copper">{a.title}</h3>
                  <p className="small mt-2">{a.excerpt}</p>
                </Link>
              </Reveal>
            ))}
            <p className="border-t border-ink/20 pt-7 text-[12px] text-ink/65">محتوى تعريفي عام، وليس استشارة قانونية.</p>
          </div>
        </div>
      </section>

      <section id="path" className="shell mt-24 scroll-mt-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-6">
          <div>
            <p className="label mb-4">The File Path</p>
            <h2 className="h2">مسار الملف</h2>
          </div>
          <p className="max-w-[20rem] text-[13px] leading-[2] text-ink/65">
            من أول قراءة إلى الإقفال. اضغط على أي مرحلة لترى ما يحدث فيها وما تستلمه في نهايتها.
          </p>
        </div>
        <CasePath />
      </section>

      <section className="shell mt-24">
        <div className="grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-3">
          {site.offices.map((o) => (
            <div key={o.city}>
              <p className="label mb-2">{o.en}</p>
              <p className="display text-[22px]">{o.city}</p>
              <p className="small mt-2">{o.line}</p>
              
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-20">
        <div className="border border-ink/20 p-8 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label mb-4">Start</p>
              <h2 className="h2">ابدأ بسؤال، لا بملف كامل.</h2>
              <p className="body mt-4 max-w-xl">أخبرنا بالمسألة في ثلاث جمل. سنخبرك إن كانت تحتاج محاميًا، أو تحتاج قرارًا إداريًا فقط.</p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[12.5px] text-ink/70">
                <span>{site.hours}</span>
                <a href={`mailto:${site.email}`} dir="ltr" className="text-copper hover:underline">{site.email}</a>
                <span>الرياض · جدة · دبي</span>
              </div>
            </div>
            <div className="flex flex-col justify-end gap-4 lg:col-span-5">
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-solid">تواصل معنا</Link>
                <WhatsApp variant="inline" />
              </div>
              <p className="text-[11.5px] leading-[1.9] text-ink/60">متوسط الرد: يوم عمل واحد. لا نشارك بياناتك خارج المكتب.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
