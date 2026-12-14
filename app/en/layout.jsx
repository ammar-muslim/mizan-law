import LangSync from '../../components/LangSync';

export const metadata = {
  title: { default: 'Mizan & Partners — Legal counsel built on market judgement', template: '%s — Mizan & Partners' },
  description: 'A demonstration concept for a law firm website. Firm details, people, offices and credentials are illustrative and unverified.',
};

export default function EnLayout({ children }) {
  return (
    <div dir="ltr" lang="en" className="text-start">
      <LangSync />
      {children}
    </div>
  );
}
