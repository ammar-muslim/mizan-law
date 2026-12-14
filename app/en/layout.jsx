import LangSync from '../../components/LangSync';

export const metadata = {
  title: { absolute: 'Mizan & Partners — Legal Counsel' },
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
