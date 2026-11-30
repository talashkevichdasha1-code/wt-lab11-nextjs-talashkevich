
import Link from "next/link";

const statistics = [
  { value: "01", label: "Участники клуба" },
  { value: "02", label: "Персональные тренеры" },
  { value: "03", label: "Программы тренировок" },
];

const plans = [
  {
    number: "01",
    name: "START",
    duration: "Базовый абонемент",
    price: "Базовый",
  },
  {
    number: "02",
    name: "PRO",
    duration: "Расширенный абонемент",
    price: "Расширенный",
    featured: true,
  },
  {
    number: "03",
    name: "PREMIUM",
    duration: "Максимальные возможности",
    price: "Премиум",
  },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            ТВОЯ ТЕРРИТОРИЯ СИЛЫ
          </p>

          <h1>
            СТАНЬ СИЛЬНЕЕ.
            <br />
            <span>СТАНЬ ЛУЧШЕ.</span>
          </h1>

          <p className="hero-description">
            FITNESS CLUB — пространство для тренировок,
            развития и достижения личных целей.
            Управляй своим абонементом, знакомься с тренерами
            и следи за активностью в клубе.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="btn-lime">
              Абонементы →
            </Link>

            <Link href="/about" className="btn-outline-light-custom">
              О клубе
            </Link>
          </div>

          <div className="hero-statistics">
            {statistics.map((item) => (
              <div key={item.value}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="members-preview">
          <div className="preview-heading">
            <h2>FITNESS CLUB SYSTEM</h2>
            <span className="count-pill">ONLINE</span>
          </div>

          <div className="system-preview">
            <div className="system-preview-logo">FC</div>
            <span className="system-preview-label">
              СИСТЕМА УПРАВЛЕНИЯ КЛУБОМ
            </span>
            <h2>
              ТВОЙ ФИТНЕС.
              <br />
              ТВОЯ СИСТЕМА.
            </h2>
            <p>
              Участники, тренеры, абонементы
              и тренировочные занятия в одном приложении.
            </p>
          </div>

          <Link href="/about" className="preview-link">
            Подробнее о проекте <span>↗</span>
          </Link>
        </div>
      </section>

      <div className="membership-ribbon">
        <span>ТРЕНИРУЙСЯ</span>
        <b>✳</b>
        <span>РАЗВИВАЙСЯ</span>
        <b>✳</b>
        <span>ДОСТИГАЙ</span>
      </div>

      <section className="plans-section">
        <div className="plans-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              ВОЗМОЖНОСТИ КЛУБА
            </p>
            <h2>АБОНЕМЕНТЫ</h2>
          </div>

          <p className="plans-description">
            Выбирай подходящий формат занятий
            <br />
            и двигайся к своим целям.
          </p>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <article
              className={`plan-card ${
                plan.featured ? "plan-card-featured" : ""
              }`}
              key={plan.number}
            >
              <span className="plan-number">{plan.number}</span>
              <h3>{plan.name}</h3>
              <span className="plan-duration">{plan.duration}</span>

              <div className="plan-price">
                {plan.price}
              </div>

              <Link href="/products" className="plan-button">
                Подробнее <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
