import LangSync from '../../components/LangSync';

export const metadata = {
  title: { default: 'Mizan & Partners — Legal counsel built on market judgement', template: '%s — Mizan & Partners' },
  description: 'A Saudi law firm working with companies, investors and public bodies on transactions, disputes and compliance. Riyadh · Jeddah · Dubai.',
};

export default function EnLayout({ children }) {
  return (
    <div dir="ltr" lang="en" className="text-start">
      <LangSync />
      {children}
    </div>
  );
}
