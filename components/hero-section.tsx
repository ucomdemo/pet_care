import { HeroCarousel } from "@/components/hero-carousel";

const heroSlides = [
  {
    imageSrc: "/assets/salon-reception.png",
    imageAlt: "寵物美容工作室接待大廳",
    tag: "Reception Gallery",
    title: "迎賓接待區",
    description: "明亮接待空間讓毛孩先熟悉環境，美容前也能安心放鬆，不急不躁地進入今天的整理節奏。",
  },
  {
    imageSrc: "/assets/salon-spa.png",
    imageAlt: "寵物美容工作室洗澡與 spa 區",
    tag: "Spa Bath Zone",
    title: "香氛沐浴區",
    description: "使用溫和洗護與分區吹整流程，依毛量與膚況調整照護方式，讓清潔與舒適感一起到位。",
  },
  {
    imageSrc: "/assets/salon-lounge.png",
    imageAlt: "寵物美容工作室獨立休息區",
    tag: "Private Lounge",
    title: "獨立休息室",
    description: "美容前後都有安靜等待區，減少互相干擾與緊張反應，特別適合慢熟或敏感型毛孩。",
  },
];

const heroPoints = [
  "一對一評估毛況與需求",
  "溫和洗護與低壓吹整流程",
  "美容前後回報照護重點",
];

export function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Luxury Pet Grooming</p>
          <h1>讓每一次梳洗修整，都像毛孩的小型度假。</h1>
          <p className="hero-text">
            咪咪貓貓以安定、細緻、乾淨為核心，提供狗狗與貓咪的洗澡、美容與日常整理服務。
            我們重視毛孩情緒與身體狀態，用舒服的節奏完成每次照護，讓外型整理與安心感同步升級。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#booking">
              立即預約諮詢
            </a>
            <a className="button button-secondary" href="#pricing">
              查看服務價格
            </a>
          </div>
          <ul className="hero-points">
            {heroPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="hero-card">
          <HeroCarousel slides={heroSlides} />
          <div className="hero-note">
            <strong>空間亮點</strong>
            <p>
              從接待、洗護到休息等待皆採分區安排，降低現場壓力與過度刺激，讓毛孩在放鬆的情況下完成整體照護。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
