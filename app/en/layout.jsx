import LangSync from '../../components/LangSync';

export const metadata = {
  title: { default: 'Mizan & Partners — Legal counsel built on market judgement', template: '%s — Mizan & Partners' },
  description: 'Corporate, commercial, dispute and compliance counsel with a clear mandate and defined delivery.',
};

export default function EnLayout({ children }) {
  return (
    <div dir="ltr" lang="en" className="text-start">
      <LangSync />
      {children}
    </div>
  );
}
