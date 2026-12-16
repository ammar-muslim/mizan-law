const steps=[
{n:'01',ar:'الفهم',en:'Understand',title:'نبدأ بالسؤال الصحيح',body:'نستمع إلى المسألة ونراجع الوقائع والمستندات، ثم نفصل بين ما هو عاجل وما يحتاج إلى قرار مدروس.',deliver:'تحديد نطاق التكليف والأولويات'},
{n:'02',ar:'التقييم',en:'Assess',title:'نضع الخيارات أمامك',body:'نقارن المسارات القانونية من حيث الأثر والمخاطر والوقت والتكلفة، ونوضح ما نعرفه وما لا يزال بحاجة إلى تحقق.',deliver:'خريطة خيارات ومخاطر واضحة'},
{n:'03',ar:'التحرك',en:'Act',title:'نحوّل الرأي إلى إجراء',body:'يتولى محامٍ مسؤول تنفيذ المسار المتفق عليه، مع تحديثات مركزة ومخرجات قابلة للمراجعة.',deliver:'صياغة أو تفاوض أو تمثيل'},
{n:'04',ar:'المتابعة',en:'Follow through',title:'نغلق الحلقة ولا نترك التفاصيل',body:'نتحقق من اكتمال التنفيذ، ونرصد الالتزامات والمواعيد اللاحقة حتى لا تضيع الخطوة التالية بين الأطراف.',deliver:'سجل تسليم والتزامات لاحقة'}
];

export default function ScrollStory(){
  return (
    <div className="mizan-method">
      <div className="mizan-method__grid">
        {steps.map((step)=>(
          <article key={step.n} className="mizan-method__card">
            <span className="mizan-method__num">{step.n}</span>
            <p className="mizan-method__eyebrow">{step.ar} · {step.en}</p>
            <h3>{step.title}</h3>
            <p className="mizan-method__body">{step.body}</p>
            <div className="mizan-method__deliver"><span>المخرج</span><b>{step.deliver}</b></div>
          </article>
        ))}
      </div>
    </div>
  );
}
