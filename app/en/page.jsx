import Link from 'next/link';
import WhatsApp from '../../components/WhatsApp';
export const metadata={title:{absolute:'Mizan & Partners — Legal Counsel'},alternates:{canonical:'https://ammar-muslim.github.io/mizan-law/en/',languages:{ar:'https://ammar-muslim.github.io/mizan-law/',en:'https://ammar-muslim.github.io/mizan-law/en/'}}};
export default function HomeEn(){return <>
<section className="mizan-hero mizan-hero--cinematic">
<video className="mizan-hero__video" autoPlay muted loop playsInline preload="metadata" poster="/mizan-law/images/poster-en.jpg" aria-hidden="true"><source src="/mizan-law/videos/hero-en-480.mp4" type="video/mp4" media="(max-width: 640px)"/>
<source src="/mizan-law/videos/hero-en-720.mp4" type="video/mp4"/></video>
<div className="mizan-hero__shade"/>
<div className="mizan-hero__inner shell">
<div className="mizan-hero__top"><p className="label">MIZAN &amp; PARTNERS · LEGAL COUNSEL</p><p className="label-ar">Saudi Arabia</p></div>
<div className="mizan-hero__grid">
<div className="mizan-hero__copy"><span className="mizan-kicker"><i/> Legal counsel with commercial perspective</span><h1 className="mizan-title"><span>Clarity</span><span>before the</span><span><em>decision.</em></span></h1><p className="mizan-lede">We help businesses understand legal choices, contractual exposure and the next practical step — before commitments are made.</p><div className="mizan-hero__actions"><Link href="/en/contact" className="mizan-btn">Discuss a matter <span>↖</span></Link><WhatsApp variant="inline" en={true}/></div><div className="mizan-hero__meta"><span>Corporate &amp; investment</span><span>Disputes &amp; arbitration</span><span>Governance &amp; compliance</span></div></div>
<aside className="mizan-hero__visual mizan-hero__focus"><span className="mizan-focus-index">MIZAN / LEGAL PERSPECTIVE</span><h2>Law that understands business.</h2><p>Legal analysis shaped around the commercial decision, the contract and the facts.</p><div className="mizan-focus-list"><div><b>01</b><span>Corporate structure &amp; governance</span><i>↗</i></div><div><b>02</b><span>Contracts &amp; transactions</span><i>↗</i></div><div><b>03</b><span>Disputes &amp; resolution</span><i>↗</i></div></div><div className="mizan-focus-foot"><span>LEGAL ANALYSIS</span><span>BUSINESS CONTEXT</span></div></aside>
</div>
<div className="mizan-hero__bottom"><span>Law that understands business</span><span>Clear advice · Structured delivery</span><a href="#mizan-intro">Explore our approach ↓</a></div>
</div><span className="mizan-hero__vertical">MIZAN — LAW / BUSINESS / PERSPECTIVE</span>
</section>
<section id="mizan-intro" className="shell mt-20"><div className="grid gap-10 lg:grid-cols-12"><div className="lg:col-span-3"><p className="label">Our perspective</p></div><div className="lg:col-span-8"><h2 className="h2">Legal advice should make the next decision clearer.</h2><p className="body mt-6">We begin with the facts, identify what remains uncertain, and explain the available paths before work proceeds.</p></div></div></section>
<section className="shell mt-20 mb-20"><div className="grid gap-5 md:grid-cols-3">{[['Corporate','Governance, shareholder matters and commercial structuring.'],['Transactions','Contract review, negotiation and investment-related work.'],['Disputes','Risk assessment, dispute strategy and resolution options.']].map(([t,d])=><article className="mizan-role-card" key={t}><h2>{t}</h2><p>{d}</p></article>)}</div><Link href="/en/practices" className="btn-line mt-10 inline-flex">Explore practice areas <span>↖</span></Link></section>
</>}