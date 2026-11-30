
import Link from "next/link";

const directions = [
  {
    number: "01",
    title: "Участники",
    description:
      "Ведение информации о клиентах клуба, просмотр профилей и управление участниками.",
  },
  {
    number: "02",
    title: "Тренеры",
    description:
      "Информация о специалистах клуба и их участии в тренировочном процессе.",
  },
  {
    number: "03",
    title: "Абонементы",
    description:
      "Различные варианты посещения клуба с учётом срока действия и возможностей.",
  },
  {
    number: "04",
    title: "Тренировки",
    description:
      "Организация занятий и удобная структура тренировочного процесса.",
  },
];

const technologies = [
  { name: "NEXT.JS", description: "Фреймворк веб-приложения" },
  { name: "REACT", description: "Создание пользовательского интерфейса" },
  { name: "TYPESCRIPT", description: "Типизация и надёжность кода" },
  { name: "CSS", description: "Стилизация и адаптивный дизайн" },
];

export default function About() {
  return (
    <main className="about-fitness">
      <section className="about-fitness-hero">
        <div className="about-fitness-container">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            FITNESS CLUB / ABOUT US
          </p>

          <h1>
            БОЛЬШЕ, ЧЕМ
            <br />
            <span>ПРОСТО ФИТНЕС.</span>
          </h1>

          <p className="about-fitness-intro">
            FITNESS CLUB — современное пространство для
            тренировок и развития, а также информационная
            система для удобного управления работой клуба.
          </p>

          <Link href="/products" className="btn-lime">
            Посмотреть абонементы →
          </Link>

          <div className="about-fitness-label">
            <span>FC</span>
            <span>ТВОЯ ТЕРРИТОРИЯ СИЛЫ</span>
          </div>
        </div>
      </section>

      <section className="about-fitness-container about-mission">
        <div className="about-section-title">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            НАША ИДЕЯ
          </p>
          <h2>
            КЛУБ, В КОТОРОМ
            <br />
            <span>ВСЁ ПОД КОНТРОЛЕМ.</span>
          </h2>
        </div>

        <div className="about-mission-text">
          <p>
            Главная идея FITNESS CLUB — объединить
            возможности фитнес-клуба и удобную систему
            управления его основными процессами.
          </p>
          <p>
            Система позволяет работать с информацией
            об участниках, тренерах, абонементах
            и тренировочных занятиях. Это помогает
            организовать данные и упростить работу
            с информацией клуба.
          </p>
        </div>
      </section>

      <section className="about-directions">
        <div className="about-fitness-container">
          <div className="about-section-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" />
                ВОЗМОЖНОСТИ СИСТЕМЫ
              </p>
              <h2>ЧТО ЕСТЬ В FITNESS CLUB</h2>
            </div>

            <span className="about-section-count">04 / MODULES</span>
          </div>

          <div className="about-directions-grid">
            {directions.map((item) => (
              <article className="about-direction-card" key={item.number}>
                <span className="about-direction-number">
                  {item.number}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="about-direction-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-fitness-container about-tech">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            ТЕХНОЛОГИИ ПРОЕКТА
          </p>
          <h2>
            СОЗДАНО
            <br />
            <span>С ПОМОЩЬЮ</span>
            <br />
            СОВРЕМЕННЫХ
            <br />
            ТЕХНОЛОГИЙ.
          </h2>
        </div>

        <div className="about-tech-list">
          {technologies.map((technology, index) => (
            <div className="about-tech-item" key={technology.name}>
              <span>0{index + 1}</span>
              <div>
                <strong>{technology.name}</strong>
                <p>{technology.description}</p>
              </div>
              <span className="about-tech-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-fitness-container about-final-cta">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            FITNESS CLUB
          </p>
          <h2>
            ГОТОВ НАЧАТЬ
            <br />
            <span>СВОЙ ПУТЬ?</span>
          </h2>
          <p>
            Ознакомься с доступными абонементами
            и возможностями клуба.
          </p>
        </div>

        <Link href="/products" className="btn-lime">
          Перейти к абонементам →
        </Link>
      </section>
    </main>
  );
}
