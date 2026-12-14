const services = [
  ["البرمجيات والمواقع", "حلول برمجية وتصميم وتطوير المواقع الإلكترونية."],
  ["خدمات الحاسوب", "صيانة ودعم فني وحلول لمشكلات الكمبيوتر."],
  ["خدمات الهواتف", "خدمات وصيانة ومساعدة تقنية للهواتف الذكية."],
  ["الطاقة الشمسية", "حسابات الأنظمة الشمسية وتصميم المخططات باستخدام PVsyst."]
];
export default function Home() {
  return <main>
    <header className="nav"><div className="mark">JT</div><div><strong>الجواعدة تك</strong><small>للحلول البرمجية والتقنية</small></div><a className="contact" href="https://wa.me/970569702800">تواصل معنا</a></header>
    <section className="hero"><p className="eyebrow">ALJAWADAH TECH</p><h1>تقنية تصنع<br/><span>مستقبلاً أفضل</span></h1><p className="lead">حلول تقنية وبرمجية متكاملة، بخبرة واهتمام بالتفاصيل.</p><a className="goldButton" href="https://wa.me/970569702800">اطلب خدمتك الآن</a></section>
    <section className="services"><p className="eyebrow">خدماتنا</p><h2>حلول تلبي احتياجاتك</h2><div className="cards">{services.map(([name,desc])=><article className="card" key={name}><div className="dot">✦</div><h3>{name}</h3><p>{desc}</p></article>)}</div></section>
    <footer><div className="mark small">JT</div><p>الجواعدة تك للبرمجيات — حلول تقنية لمستقبل أفضل</p><a href="https://wa.me/970569702800">+970 569 702 800</a></footer>
  </main>;
}
