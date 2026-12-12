'use client';
import { useState } from 'react';

const stages = [
  {
    n: '٠١', t: 'قراءة الملف',
    d: 'نقرأ الوقائع والوثائق قبل أي رأي: العقد، المراسلات، السجل، والقرارات السابقة. نحدد السؤال الحقيقي، لا السؤال المطروح فقط.',
    out: 'ملاحظة قراءة من صفحتين: ما نعرفه، وما ينقص، وما قد يغيّر المسار.',
    dur: '٢–٤ أيام',
  },
  {
    n: '٠٢', t: 'رسم الخيارات',
    d: 'نضع ثلاثة مسارات على الأكثر، ولكل مسار النتيجة المتوقعة والزمن والكلفة وأسوأ احتمال. لا نوصي قبل أن ترى الثلاثة.',
    out: 'مذكرة قرار: خيارات، تكلفة، وأثر كل خيار على العمل.',
    dur: '٣–٧ أيام',
  },
  {
    n: '٠٣', t: 'التنفيذ',
    d: 'صياغة أو مذكرة أو تفاوض، بمحامٍ مسؤول واحد يعرف الملف من الداخل ويجيب على أسئلتك دون تحويل.',
    out: 'المستند النهائي أو محضر التفاوض، مع نسخة قابلة للتعليق.',
    dur: '١–٣ أسابيع',
  },
  {
    n: '٠٤', t: 'الاختبار',
    d: 'مراجعة داخلية مستقلة: هل الوقائع صحيحة، وهل الصياغة تحتمل قراءة معاكسة، وهل الثغرة التي نتوقعها مغلقة؟',
    out: 'تقرير مراجعة قصير بأربع نقاط، قبل التسليم لا بعده.',
    dur: '٢–٥ أيام',
  },
  {
    n: '٠٥', t: 'الإقفال',
    d: 'توقيع أو تسليم أو إيداع، ثم أرشفة الملف وما يترتب عليه من التزامات ومواعيد نراقبها معك.',
    out: 'ملف مغلق بسجل، وقائمة التزاماتك القادمة بتواريخها.',
    dur: 'يوم التسليم',
  },
];

export default function CasePath() {
  const [i, setI] = useState(0);
  const s = stages[i];
  return (
    <div>
      <div className="path-rail" role="tablist" aria-label="مراحل الملف">
        <div className="path-track" aria-hidden="true">
          <span className="path-fill" style={{ width: `${(i / (stages.length - 1)) * 100}%` }} />
        </div>
        <div className="path-steps">
          {stages.map((st, idx) => (
            <button
              key={st.n}
              role="tab"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className={`path-step ${idx === i ? 'is-on' : ''} ${idx < i ? 'is-past' : ''}`}
            >
              <span className="path-num">{st.n}</span>
              <span className="path-title">{st.t}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="path-panel" key={i}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label-ar mb-3">المرحلة {s.n} من ٠٥</p>
            <p className="display text-[clamp(1.4rem,2.6vw,2.1rem)]">{s.t}</p>
            <p className="body mt-4 max-w-[46ch]">{s.d}</p>
          </div>
          <div className="lg:col-span-3">
            <p className="label-ar mb-3">ما تستلمه</p>
            <p className="text-[14px] leading-[2] text-ink/75">{s.out}</p>
          </div>
          <div className="lg:col-span-3">
            <p className="label-ar mb-3">المدة المعتادة</p>
            <p className="display text-[19px] text-copper">{s.dur}</p>
            <p className="small mt-2">المدة تختلف بحسب جاهزية الوثائق وطرف النزاع.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
