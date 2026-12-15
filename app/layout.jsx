import './globals.css';
import './experience.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsApp from '../components/WhatsApp';
import Motion from '../components/Motion';
import SkipLink from '../components/SkipLink';
import { site } from '../lib/site';
import Script from 'next/script';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#123c35' };
export const metadata = {
  robots: { index: false, follow: false },
  title: { default: \`\${site.legal} — مشورة قانونية تُبنى على فهم السوق\`, template: \`%s — \${site.name}\` },
  description: 'خدمات قانونية في الشركات والاستثمار والعقود والمنازعات والامتثال، بمنهج يربط التحليل القانوني بأثر القرار التجاري.',
  openGraph: { type: 'website', locale: 'ar_SA', siteName: site.name, title: \`\${site.legal} — مشورة قانونية تُبنى على فهم السوق\`, description: 'معاملات ومنازعات وامتثال، مع مسؤولية واضحة عن نطاق التكليف ومتابعة الملف.', images: ['https://ammar-muslim.github.io/mizan-law/images/hero.jpg'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <Script id="lang-sync" strategy="beforeInteractive">{\`try{var p=location.pathname;if(p.indexOf('/en/')>=0||/\/en$/.test(p)){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}\`}</Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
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