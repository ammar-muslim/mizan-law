import './globals.css';
import './experience.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsApp from '../components/WhatsApp';
import Motion from '../components/Motion';
import SkipLink from '../components/SkipLink';
import { site } from '../lib/site';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#123c35' };
export const metadata = {
  robots: { index: false, follow: false },
  title: { default: `${site.legal} — مشورة قانونية تُبنى على فهم السوق`, template: `%s — ${site.name}` },
  description: 'خدمات قانونية في الشركات والاستثمار والعقود والمنازعات والامتثال، بمنهج يربط التحليل القانوني بأثر القرار التجاري.',
  openGraph: { type: 'website', locale: 'ar_SA', siteName: site.name, title: `${site.legal} — مشورة قانونية تُبنى على فهم السوق`, description: 'معاملات ومنازعات وامتثال، مع مسؤولية واضحة عن نطاق التكليف ومتابعة الملف.', images: ['https://ammar-muslim.github.io/mizan-law/images/hero.jpg'] },
};

export default function RootLayout({ children }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'ميزان وشركاه للمحاماة والاستشارات القانونية',
    alternateName: ['ميزان وشركاه', 'MIZAN & PARTNERS'],
    url: 'https://ammar-muslim.github.io/mizan-law/',
    email: 'ammarsbus@gmail.com',
    address: { '@type': 'PostalAddress', addressCountry: 'SA' },
    areaServed: 'SA',
    serviceType: [
      'الشركات والتجاري',
      'الاندماج والاستحواذ',
      'التحكيم',
      'التقاضي وتسوية المنازعات',
      'العمل والتوظيف',
      'العقارات والإنشاءات',
      'الأنظمة والامتثال',
      'الملكية الفكرية والتقنية'
    ]
  };

  return (
    <html lang="ar" dir="rtl">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script dangerouslySetInnerHTML={{ __html: "try{var p=location.pathname;if(p.indexOf('/en/')>=0||p.slice(-3)==='/en'){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}" }} />
        <SkipLink />
        <Header />
        <main id="main">{children}</main>
        <WhatsApp />
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
