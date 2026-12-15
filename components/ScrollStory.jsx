'use client';
import {useEffect,useState} from 'react';
const steps=[
{n:'01',ar:'الفهم',en:'Understand',title:'نبدأ بالسؤال الصحيح',body:'نستمع إلى المسألة ونراجع الوقائع والمستندات، ثم نفصل بين ما هو عاجل وما يحتاج إلى قرار مدروس.',deliver:'تحديد نطاق التكليف والأولويات'},
{n:'02',ar:'التقييم',en:'Assess',title:'نضع الخيارات أمامك',body:'نقارن المسارات القانونية من حيث الأثر والمخاطر والوقت والتكلفة، ونوضح ما نعرفه وما لا يزال بحاجة إلى تحقق.',deliver:'خريطة خيارات ومخاطر واضحة'},
{n:'03',ar:'التحرك',en:'Act',title:'نحوّل الرأي إلى إجراء',body:'يتولى محامٍ مسؤول تنفيذ المسار المتفق عليه، مع تحديثات مركزة ومخرجات قابلة للمراجعة.',deliver:'صياغة أو تفاوض أو تمثيل'},
{n:'04',ar:'المتابعة',en:'Follow through',title:'نغلق الحلقة ولا نترك التفاصيل',body:'نتحقق من اكتمال التنفيذ، ونرصد الالتزامات والمواعيد اللاحقة حتى لا تضيع الخطوة التالية بين الأطراف.',deliver:'سجل تسليم والتزامات لاحقة'}
];
export default function ScrollStory(){
 const[active,setActive]=useState(0);
 useEffect(()=>{
  const nodes=[...document.querySelectorAll('[data-story-step]')];
  if(!nodes.length)return;
  let raf=0;
  const update=()=>{
   raf=0;
   const target=window.innerHeight*.45;
   let nearest=0,best=Infinity;
   nodes.forEach((node,index)=>{
    const rect=node.getBoundingClientRect();
    const center=rect.top+rect.height*.42;
    const distance=Math.abs(center-target);
    if(distance<best){best=distance;nearest=index;}
   });
   setActive(current=>current===nearest?current:nearest);
  };
  const onScroll=()=>{if(!raf)raf=window.requestAnimationFrame(update)};
  update();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)window.cancelAnimationFrame(raf)};
 },[]);
 const current=steps[active];
 return <div className="mizan-story">
  <div className="mizan-story__visual" aria-live="polite">
   <div className="mizan-story__visual-top"><span>THE MIZAN METHOD</span><span>{current.n} / 04</span></div>
   <div className="mizan-story__orbit" key={active}>
    <div className="mizan-story__orbit-ring ring-one"/><div className="mizan-story__orbit-ring ring-two"/>
    <div className="mizan-story__core"><span>{current.n}</span><b>{current.ar}</b></div>
    <button type="button" className="mizan-story__orbit-dot dot-one" aria-label="الانتقال إلى مرحلة الفهم" onClick={()=>setActive(0)}/><button type="button" className="mizan-story__orbit-dot dot-two" aria-label="الانتقال إلى مرحلة المتابعة" onClick={()=>setActive(3)}/>
   </div>
   <div className="mizan-story__visual-bottom"><span>{current.en}</span><span className="mizan-story__progress"><i style={{width:((active+1)*25)+'%'}}/></span></div>
  </div>
  <div className="mizan-story__steps">
   {steps.map((step,index)=><article key={step.n} data-story-step={index} tabIndex={0} aria-current={active===index?'step':undefined} onMouseEnter={()=>setActive(index)} onFocus={()=>setActive(index)} className={'mizan-story__step '+(active===index?'is-active':'')}>
    <div className="mizan-story__step-index"><span>{step.n}</span><i/></div>
    <div className="mizan-story__step-copy"><p className="mizan-story__eyebrow">{step.ar} · {step.en}</p><h3>{step.title}</h3><p className="mizan-story__body">{step.body}</p><div className="mizan-story__deliver"><span>المخرج</span><b>{step.deliver}</b></div></div>
   </article>)}
  </div>
 </div>
}
