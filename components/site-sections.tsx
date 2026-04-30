const highlights = [
  {
    title: "細緻評估再開始",
    body: "從毛流、皮膚狀態到個性反應都會先觀察，再安排合適的洗護與修整節奏，避免一次做太滿造成壓力。",
  },
  {
    title: "溫和且低刺激",
    body: "使用溫和配方與分段吹整流程，降低噪音、拉扯與不適感，讓第一次來的毛孩也能慢慢適應。",
  },
  {
    title: "整理後更好照顧",
    body: "除了外型修整，我們也會提供日常梳理、清潔與居家保養建議，幫你把舒服的狀態延續回家。",
  },
];

const services = [
  {
    number: "01",
    title: "基礎洗護美容",
    body: "包含洗澡、吹整、基礎梳毛、耳部清潔與腳底整理，適合定期維持乾淨與蓬鬆狀態。",
  },
  {
    number: "02",
    title: "造型修剪",
    body: "依照品種特性、毛量與生活習慣調整修剪比例，兼顧美觀、透氣與返家後的整理便利性。",
  },
  {
    number: "03",
    title: "貓咪洗護",
    body: "以減壓與安全為優先，控制節奏與接觸時間，協助長毛貓與換毛期貓咪維持舒適清爽。",
  },
  {
    number: "04",
    title: "局部整理照護",
    body: "提供臉部、腳底、屁屁毛、指甲與局部打結處理，適合兩次大美容之間的快速維護。",
  },
];

const prices = [
  ["小型犬基礎洗護", "NT$900 起"],
  ["中型犬基礎洗護", "NT$1,500 起"],
  ["造型修剪方案", "NT$1,400 起"],
  ["貓咪洗護美容", "NT$1,800 起"],
  ["局部整理加購", "NT$300 起"],
] as const;

const processSteps = [
  {
    number: "1",
    title: "預約需求確認",
    body: "先了解毛孩品種、體型、毛況與過去美容經驗，安排合適時段與服務內容。",
  },
  {
    number: "2",
    title: "到店評估狀態",
    body: "現場再次確認皮膚、打結與情緒反應，必要時微調流程與預估完成時間。",
  },
  {
    number: "3",
    title: "洗護與修整",
    body: "依毛孩狀態分段完成洗澡、吹整與修剪，過程中保持低壓節奏與清楚照護觀察。",
  },
  {
    number: "4",
    title: "完成與回饋",
    body: "交回時說明當日整理重點、毛況變化與居家建議，讓後續照顧更有方向。",
  },
];

const reviews = [
  {
    tag: "貴賓洗護",
    body: "第一次帶 Momo 來就很放心，美容師會先確認皮膚與毛流狀況，修剪後乾淨蓬鬆，連腳底毛和耳朵也整理得很細。",
    footer: "林小姐，飼主 Momo",
  },
  {
    tag: "柴犬換毛",
    body: "Cookie 很怕吹風，這裡會分段安撫，節奏抓得很好。結束後毛量明顯輕盈，回家沙發上掉毛也少很多。",
    footer: "周先生，飼主 Cookie",
  },
  {
    tag: "幼貓初體驗",
    body: "Nori 第一次洗澡原本很緊張，店家會一路回報狀況，也不會硬做流程。洗完香味很舒服，指甲和屁屁毛也處理得很俐落。",
    footer: "陳小姐，飼主 Nori",
  },
  {
    tag: "造型修剪",
    body: "最喜歡的是溝通很清楚，會先確認想要的臉型和腿部比例。成品不會過度修短，拍照很好看，維持度也比以前久。",
    footer: "黃小姐，飼主 Latte",
  },
  {
    tag: "敏感肌照護",
    body: "我們家貓咪皮膚偏敏感，這裡有特別調整洗劑和吹整方式，回家後沒有泛紅或抓癢，整體照護感受非常專業。",
    footer: "張小姐，飼主 Miu Miu",
  },
  {
    tag: "接送體驗",
    body: "預約時間準、接送流程也順。最加分的是完成後還會提醒居家梳理重點，不只是洗澡而已，是真的有在幫忙維持狀態。",
    footer: "王先生，飼主 Poki",
  },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            🐾
          </span>
          <span>
            <strong>咪咪貓貓</strong>
            <small>Pet Grooming Studio</small>
          </span>
        </a>
        <nav className="nav-links">
          <a href="#services">服務項目</a>
          <a href="#pricing">價格方案</a>
          <a href="#reviews">顧客評價</a>
          <a href="#booking">立即預約</a>
        </nav>
      </div>
    </header>
  );
}

export function HighlightsSection() {
  return (
    <section className="highlights">
      <div className="container highlight-grid">
        {highlights.map((item) => (
          <article key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>服務項目</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.number} className="service-card">
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container pricing-layout">
        <div>
          <p className="eyebrow">Pricing</p>
          <h2>清楚透明的照護價格</h2>
          <p className="section-copy">
            價格會依體型、毛量、打結程度與服務內容調整。以下為常見方案起價，實際報價會在預約與到店評估後確認。
          </p>
        </div>
        <div className="pricing-card">
          {prices.map(([label, value]) => (
            <div key={label} className="price-row">
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Process</p>
          <h2>從預約到交回的完整流程</h2>
        </div>
        <div className="timeline">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Reviews</p>
          <h2>飼主們的真實回饋</h2>
        </div>
        <div className="review-marquee" aria-label="顧客評價輪播">
          <div className="review-track">
            {duplicatedReviews.map((review, index) => (
              <blockquote key={`${review.footer}-${index}`} className="review-card">
                <div className="review-card-top">
                  <span className="review-tag">{review.tag}</span>
                  <span className="review-rating" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                </div>
                <p>{review.body}</p>
                <footer>{review.footer}</footer>
              </blockquote>
            ))}
          </div>
        </div>
        <div className="review-summary" aria-hidden="true">
          <span>6 則真實回饋</span>
          <span>細緻修剪</span>
          <span>低壓安撫</span>
          <span>洗護後續建議</span>
        </div>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section className="section location-section" id="location">
      <div className="container location-layout">
        <div className="location-copy">
          <p className="eyebrow">Location</p>
          <h2>好找也好停留</h2>
          <p className="section-copy">
            工作室位於臺北市松山區復興北路99號14樓，鄰近南京復興站，步行前往便利，周邊也有停車場與路邊停車格，方便接送毛孩來回。
          </p>
          <div className="location-card">
            <p className="location-label">工作室地址</p>
            <p className="location-address">臺北市松山區復興北路99號14樓</p>
            <p className="location-note">
              建議提早 5 至 10 分鐘到店，讓毛孩先熟悉空間，也方便現場做基本狀態評估。
            </p>
          </div>
        </div>
        <figure className="location-map-card">
          <img src="/assets/pet-location-map-3d.png" alt="咪咪貓貓工作室周邊位置示意圖" />
        </figure>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <p>咪咪貓貓 Pet Grooming Studio</p>
        <p>© {new Date().getFullYear()} Gentle grooming for dogs and cats.</p>
      </div>
    </footer>
  );
}
