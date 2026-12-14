'use client';
import { useState } from 'react';

const services = [
  {icon:'⌘',title:'البرمجيات والحلول الرقمية',desc:'برمجة المواقع، تثبيت البرامج، وخدمات الحاسوب والحلول الرقمية.'},
  {icon:'▣',title:'الهواتف الذكية',desc:'خدمات الهواتف وصيانتها وحلولها التقنية.'},
  {icon:'☼',title:'الطاقة الشمسية',desc:'حسابات الأنظمة الشمسية وتصميم المخططات باستخدام PVsyst.'},
  {icon:'▤',title:'الأكاديمية التقنية',desc:'شروحات ودروس ومحتوى تعليمي يساعدك على تطوير مهاراتك.'},
];

export default function Home(){
  const [showRequest,setShowRequest]=useState(false);
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [details,setDetails]=useState('');
  const [sent,setSent]=useState(false);
  function submit(e:React.FormEvent){e.preventDefault(); if(!name.trim()||!phone.trim()||!details.trim())return;
    const key='aljawadah_demo_requests';
    const old=JSON.parse(localStorage.getItem(key)||'[]');
    old.push({id:Date.now(),name,phone,details,status:'طلب جديد',createdAt:new Date().toISOString()});
    localStorage.setItem(key,JSON.stringify(old));setSent(true);setName('');setPhone('');setDetails('');
  }
  return <>
    <header className="top"><div className="wrap nav">
      <a className="brand" href="#"><div className="mark">JT</div><div><b>الجواعدة تك</b><small>ALJAWADAH TECH</small></div></a>
      <nav className="links"><a href="#services">خدماتنا</a><a href="#about">عن المنصة</a><a href="#contact">تواصل معنا</a><a href="/admin">الإدارة</a></nav>
      <button className="btn" onClick={()=>setShowRequest(true)}>اطلب خدمة</button>
    </div></header>
    <main>
      <section className="hero"><div className="wrap heroGrid">
        <div><div className="eyebrow">منصة الجواعدة تك الرقمية</div><h1>حلول تقنية<br/>لمستقبل أفضل</h1>
          <p>كل خدماتك التقنية في مكان واحد. نساعدك على الوصول إلى حلول عملية في البرمجيات والهواتف والطاقة الشمسية والتقنية.</p>
          <button className="btn" onClick={()=>setShowRequest(true)}>ابدأ طلبك الآن</button> <a className="btn ghost" href="#services">اكتشف خدماتنا</a>
        </div>
        <div className="heroCard"><div className="bigJT">JT</div><span>ROYAL GOLD • TECHNOLOGY</span></div>
      </div></section>
      <section id="services"><div className="wrap"><h2 className="sectionTitle">خدماتنا</h2><p className="sub">مجموعة من الحلول التقنية تحت سقف واحد</p>
        <div className="grid">{services.map(s=><article className="card" key={s.title}><div className="ico">{s.icon}</div><h3>{s.title}</h3><p>{s.desc}</p></article>)}</div>
      </div></section>
      <section id="about"><div className="wrap"><h2 className="sectionTitle">كيف نعمل؟</h2><p className="sub">خطوات واضحة من الطلب حتى الإنجاز</p>
        <div className="steps"><div className="step"><b>01 — أرسل طلبك</b><p>صف الخدمة التي تحتاجها وبيانات التواصل.</p></div><div className="step"><b>02 — نراجع التفاصيل</b><p>يتواصل فريقنا معك لتأكيد التفاصيل والتكلفة.</p></div><div className="step"><b>03 — تابع التنفيذ</b><p>تابع حالة طلبك وتواصل مع فريق الجواعدة تك.</p></div></div>
      </div></section>
      <section id="contact"><div className="wrap"><div className="contact"><div><h2>جاهز تبدأ مشروعك؟</h2><p>تواصل مع الجواعدة تك واطلب الخدمة المناسبة.</p></div><a className="btn" href="https://wa.me/970569702800" target="_blank" rel="noreferrer">تواصل عبر واتساب</a></div></div></section>
    </main>
    <footer><div className="wrap footerRow"><span>© 2026 الجواعدة تك للبرمجيات</span><span>حلول تقنية لمستقبل أفضل</span></div></footer>
    {showRequest&&<div style={{position:'fixed',inset:0,background:'#000b',zIndex:10,display:'grid',placeItems:'center',padding:18}}><div className="adminBox" style={{width:'min(560px,100%)'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><h2 style={{color:'var(--gold2)',marginTop:0}}>طلب خدمة جديد</h2><button className="btn ghost" onClick={()=>{setShowRequest(false);setSent(false)}}>إغلاق</button></div>
      {sent?<p className="notice">تم حفظ الطلب في هذا المتصفح كنسخة تجريبية. لم يتم إرساله إلى خادم بعد.</p>:<form className="form" onSubmit={submit}>
        <input placeholder="الاسم الكامل" value={name} onChange={e=>setName(e.target.value)} required/>
        <input placeholder="رقم الهاتف" value={phone} onChange={e=>setPhone(e.target.value)} required/>
        <textarea placeholder="اكتب تفاصيل الخدمة المطلوبة" value={details} onChange={e=>setDetails(e.target.value)} required/>
        <button className="btn" type="submit">حفظ الطلب التجريبي</button>
      </form>}
    </div></div>}
  </>;
}
