import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsApp from '../components/WhatsApp';
import { site } from '../lib/site';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0E1B2A' };

export const metadata = {
  title: { default: `${site.legal} — مشورة قانونية تُبنى على فهم السوق`, template: `%s — ${site.name}` },
  description: 'شركة محاماة سعودية تعمل مع الشركات والمستثمرين والجهات الحكومية في المعاملات والمنازعات والامتثال. الرياض · جدة · دبي.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <WhatsApp />
        <Footer />
      </body>
    </html>
  );
}
