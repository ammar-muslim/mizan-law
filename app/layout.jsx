import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { site } from '../lib/site';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#111111' };

export const metadata = {
  title: { default: `${site.legal} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: 'شركة محاماة سعودية تعمل مع الشركات والمستثمرين والجهات الحكومية في المعاملات والمنازعات والامتثال.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
