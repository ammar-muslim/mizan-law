import LangSync from '../../components/LangSync';

export const metadata = {
  title: { default: 'Mizan & Partners — Legal Counsel', template: '%s — Mizan & Partners' },
  description: 'Corporate, commercial, dispute and compliance counsel with a clear mandate and defined delivery.',
  alternates: { canonical: 'https://ammar-muslim.github.io/mizan-law/en/' },
  openGraph: {
    title: 'Mizan & Partners — Legal Counsel',
    description: 'Corporate, commercial, dispute and compliance counsel with a clear mandate and defined delivery.',
    url: 'https://ammar-muslim.github.io/mizan-law/en/',
    siteName: 'Mizan & Partners',
    locale: 'en_US',
    type: 'website',
    images: ['https://images.pexels.com/videos/8061607/pexels-photo-8061607.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mizan & Partners — Legal Counsel',
    description: 'Corporate, commercial, dispute and compliance counsel with a clear mandate and defined delivery.',
    images: ['https://images.pexels.com/videos/8061607/pexels-photo-8061607.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200'],
  },
};

export default function EnLayout({ children }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{
        __html: "document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr';",
      }} />
      <div dir="ltr" lang="en" className="text-start">
      <LangSync />
        {children}
      </div>
    </>
  );
}
