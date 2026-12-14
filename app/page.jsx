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
      <section className="mizan-hero mizan-hero--cinematic">
        <video className="mizan-hero__video" autoPlay muted loop playsInline preload="metadata" poster="https://images.pexels.com/videos/8061607/pexels-photo-8061607.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=627&amp;fit=crop&amp;w=1200" aria-hidden="true">
          <source src="https://videos.pexels.com/video-files/8061607/8061607-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        </video>
        <div className="mizan-hero__shade" aria-hidden="true" />
        <div className="mizan-hero__inner shell">
          <div className="mizan-hero__top">
            <p className="label">MIZAN &amp; PARTNERS · LEGAL COUNSEL</p>
            <p className="label-ar">الرياض · المملكة العربية السعودية</p>
          </div>
          <div className="mizan-hero__grid">
            <div className="mizan-hero__copy">
              <span className="mizan-kicker"><i/> ميزان وشركاه للمحاماة والاستشارات القانونية</span>
              <h1 className="mizan-title"><span>الرؤية</span><span>القانونية التي</span><span><em>تسبق القرار.</em></span></h1>
              <p className="mizan-lede">حين تتداخل الأعمال مع القانون، تحتاج إلى قراءة دقيقة للمشهد، وخيارات واضحة، وخطوة محسوبة قبل الالتزام.</p>
              <div className="mizan-hero__actions">
                <Link href="/contact" className="mizan-btn">ناقش مسألتك <span>↖</span></Link>
                <WhatsApp variant="inline"/>
              </div>
              <div className="mizan-hero__meta"><span>الشركات والاستثمار</span><span>المنازعات والتحكيم</span><span>الحوكمة والامتثال</span></div>
            </div>
            <aside className="mizan-hero__visual mizan-hero__focus">
              <span className="mizan-focus-index">MIZAN / LEGAL PERSPECTIVE</span>
              <h2>من فهم المسألة إلى وضوح القرار.</h2>
              <p>قراءة قانونية تراعي أثر القرار على الشركة والعقد والعلاقة التجارية.</p>
              <div className="mizan-focus-list">
                <div><b>01</b><span>هيكلة الشركات والحوكمة</span><i>↗</i></div>
                <div><b>02</b><span>العقود والمعاملات التجارية</span><i>↗</i></div>
                <div><b>03</b><span>المنازعات والتسوية والتحكيم</span><i>↗</i></div>
              </div>
              <div className="mizan-focus-foot"><span>LEGAL ANALYSIS</span><span>BUSINESS CONTEXT</span></div>
            </aside>
          </div>
          <div className="mizan-hero__bottom"><span>قانون يفهم الأعمال</span><span>رأي واضح · تنفيذ منظم</span><a href="#mizan-intro">اكتشف منهجنا ↓</a></div>
        </div>
        <span className="mizan-hero__vertical">MIZAN — LAW / BUSINESS / PERSPECTIVE</span>
      </section>
      <section id="mizan-intro" className="shell mt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3"><p className="label">Contents</p></div>
          <div className="lg:col-span-9">
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { n: '٠١', t: 'المجالات', d: 'تخصصات قانونية مترابطة تبدأ من فهم احتياجك.', h: '/practices' },
                { n: '٠٢', t: 'الفريق', d: 'مسارات عمل واضحة ومسؤولية محددة لكل تكليف.', h: '/team' },
                { n: '٠٣', t: 'مقالات', d: 'محتوى معرفي يشرح المسائل القانونية.', h: '/insights' },
                { n: '٠٤', t: 'عن المكتب', d: 'الفلسفة المهنية وآلية التعامل مع الملفات.', h: '/about' },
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
                تُحدد لغة العمل ونطاق المسؤولية وآلية التواصل بحسب التكليف، ويُوضح ذلك قبل بدء العمل.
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

      <section className="mizan-principles shell"><div className="mizan-principles__head"><p className="label">THE MIZAN STANDARD</p><h2 className="h2">قيمة العمل القانوني<br/><span>في وضوح ما يليه.</span></h2></div><div className="mizan-principles__grid">{[['01','قراءة دقيقة','نفهم الوقائع والمستندات قبل بناء الرأي.'],['02','خيارات مفهومة','نشرح البدائل وآثارها دون لغة مبهمة.'],['03','مسؤولية واضحة','نحدد نطاق التكليف والمخرجات منذ البداية.'],['04','متابعة منظمة','نوضح الخطوة التالية وما يلزم لاستكمالها.']].map(([n,t,d])=><article className="mizan-principle" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><i>↗</i></article>)}</div></section>

      <section className="mizan-topic-band"><div className="shell"><p className="label">AREAS OF COUNSEL</p><div className="mizan-topic-band__items"><span>حوكمة الشركات</span><i>✳</i><span>العقود التجارية</span><i>✳</i><span>الاستثمار</span><i>✳</i><span>تسوية المنازعات</span><i>✳</i><span>الامتثال</span></div></div></section>
      <section className="mizan-case-note shell"><div className="mizan-case-note__copy"><p className="label">HOW WE APPROACH A MATTER</p><h2 className="h2">لا نبدأ بوعدٍ بالنتيجة.<br/><span>نبدأ بفهم الملف.</span></h2><p className="body">تختلف النتائج بحسب الوقائع والمستندات والإجراءات والجهة المختصة. لذلك نعرض طريقة التفكير والعمل، ولا نستخدم نتائج أو أرقام قضايا غير موثقة كوعود للعميل.</p><Link href="/cases" className="btn-line">كيف نقرأ الملفات <span>↖</span></Link></div><div className="mizan-case-note__visual"><img src="https://images.pexels.com/photos/7984733/pexels-photo-7984733.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=627&amp;fit=crop&amp;w=1200" alt="رجل بزي خليجي يستخدم حاسوبًا محمولًا في بيئة عمل" loading="lazy"/><span>مشهد مهني · بيئة عمل خليجية</span></div></section>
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
        <div className="grid gap-6 border-y border-ink/15 py-9 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4"><p className="label">SCOPE &amp; JURISDICTION</p><h2 className="h3 mt-3">نطاق العمل يبدأ من اختصاص المسألة.</h2></div>
          <p className="body lg:col-span-7 lg:col-start-6">تُحدد الجهة المختصة ونطاق التغطية بحسب طبيعة المسألة ومكانها والأنظمة ذات الصلة، قبل الاتفاق على أي تكليف.</p>
        </div>
      </section>

      <section className="shell mt-20">
        <div className="border border-ink/20 p-8 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label mb-4">Start</p>
              <h2 className="h2">ابدأ بسؤال، لا بملف كامل.</h2>
              <p className="body mt-4 max-w-xl">أخبرنا بالمسألة في ثلاث جمل. نوضح لك ما إذا كانت المسألة ضمن نطاق الخدمات المقترحة أو تحتاج مسارًا آخر.</p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[12.5px] text-ink/70">
                <span>{site.hours}</span>
                <a href={`mailto:${site.email}`} dir="ltr" className="text-copper hover:underline">{site.email}</a>
                <span>نطاق العمل: بحسب الاختصاص وطبيعة التكليف</span>
              </div>
            </div>
            <div className="flex flex-col justify-end gap-4 lg:col-span-5">
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-solid">تواصل معنا</Link>
                <WhatsApp variant="inline" />
              </div>
              <p className="text-[11.5px] leading-[1.9] text-ink/60">تُراجع المعلومات الأولية، ثم يُحدد نطاق العمل والأتعاب كتابةً قبل البدء.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
