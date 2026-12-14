import './globals.css';
import './experience.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsApp from '../components/WhatsApp';
import Motion from '../components/Motion';
import { site } from '../lib/site';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#123c35' };
export const metadata = {
  robots: { index: false, follow: false },
  title: { default: `${site.legal} — مشورة قانونية تُبنى على فهم السوق`, template: `%s — ${site.name}` },
  description: 'شركة محاماة سعودية تعمل مع الشركات والمستثمرين والجهات الحكومية في المعاملات والمنازعات والامتثال. الرياض · جدة · دبي.',
  openGraph: { type: 'website', locale: 'ar_SA', siteName: site.name, title: `${site.legal} — مشورة قانونية تُبنى على فهم السوق`, description: 'معاملات ومنازعات وامتثال، مع محامٍ مسؤول واحد يعرف ملفك من الداخل.', images: ['https://ammar-muslim.github.io/mizan-law/images/hero.jpg'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a href="#main" className="skip-link">تجاوز إلى المحتوى</a>
        <Header />
        <div className="mizan-demo-ribbon" role="note"><span>نسخة عرض تجريبية</span> · الأسماء والعناوين وبيانات التواصل والملفات تحتاج اعتمادًا قبل الاستخدام التجاري.</div>
        <main id="main">{children}</main>
        <WhatsApp />
        <Footer />
        <Motion />
      </body>
    </html>
  );
}