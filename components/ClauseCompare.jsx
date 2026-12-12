'use client';
import { useState } from 'react';

const versions = {
  weak: {
    label: 'الصياغة الضعيفة',
    text: 'يتحمل الطرف الثاني غرامة تأخير عن كل يوم تأخير في التسليم، ويحق للطرف الأول خصمها من المستحقات.',
    notes: [
      'كلمة «التسليم» غير مرتبطة بملحق أو تاريخ محدد، فلا يمكن إثبات اليوم الذي بدأ منه التأخير.',
      'لا يوجد أساس للحساب: نسبة من ماذا؟ من قيمة العقد كله أم من الأعمال المتأخرة؟',
      'لا يوجد سقف، فيصبح الرقم قابلًا للنزاع من الطرفين.',
      'لا استثناءات مكتوبة لما لا يدخل في حساب التأخير.',
      'مسار الخصم غامض: من أي مستحقات، ومتى، وبأي إشعار.',
    ],
  },
  strong: {
    label: 'الصياغة المعدّلة',
    text: 'إذا تأخر المقاول عن تسليم الأعمال المحددة في الملحق (ب) عن التاريخ المثبت فيه، استحق صاحب العمل غرامة تأخير بواقع ٠٫١٪ من قيمة الأعمال المتأخرة لكل يوم تأخير، بحد أقصى ١٠٪ من قيمتها. تُحسب الغرامة من اليوم التالي لتاريخ التسليم المتفق عليه، ولا تُحتسب خلال أي مدة تأخير سببها تعليق من جهة حكومية أو أمر تغيير صادر من صاحب العمل، بشرط إشعار يقدم خلال خمسة أيام عمل. تُخصم الغرامة من الدفعة التالية أو من ضمان الأداء، ولا يجوز حجب الدفعة كاملة بسببها.',
    notes: [
      'الإخلال محدد بمرجع: الملحق (ب) وتاريخه، فأصبح قابلًا للإثبات.',
      'الأساس واضح: نسبة من قيمة الأعمال المتأخرة فقط.',
      'سقف محدد يمنع أن تتحول الغرامة إلى مصادرة.',
      'الاستثناءات مكتوبة ومشروطة بإشعار بمدة، فصارت قابلة للتطبيق.',
      'مسار الاستيفاء محدد، مع منع حجب الدفعة كاملة.',
    ],
  },
};

export default function ClauseCompare() {
  const [k, setK] = useState('weak');
  const v = versions[k];
  return (
    <div className="my-14 border border-ink/20 bg-white/40">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 px-6 py-4">
        <p className="label">صياغتان لبند واحد</p>
        <div className="flex gap-1">
          {Object.entries(versions).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setK(key)}
              className={`px-3 py-1.5 text-[12px] transition-colors ${k === key ? 'bg-ink text-paper' : 'text-ink/70 hover:text-ink'}`}
            >
              {val.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-8 p-6 lg:grid-cols-12 lg:p-8">
        <div className="lg:col-span-7">
          <p className={`text-[15.5px] leading-[2.1] ${k === 'weak' ? 'text-ink/60' : 'text-ink'}`}>{v.text}</p>
          {k === 'weak' && (
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-copper">ما ينقص هذه الصياغة</p>
          )}
        </div>
        <div className="lg:col-span-5">
          <ol className="space-y-3 border-s border-ink/15 ps-5">
            {v.notes.map((n, i) => (
              <li key={n} className="text-[13px] leading-[1.95] text-ink/75">
                <span className="me-2 font-mono text-[10px] text-copper">{String(i + 1).padStart(2, '0')}</span>
                {n}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
