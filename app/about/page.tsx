
import Link from "next/link";

const advantages = [
  {
    number: "01",
    title: "Современные технологии",
    description:
      "Сайт разработан с использованием React и Next.js — современных инструментов веб-разработки.",
  },
  {
    number: "02",
    title: "Удобная структура",
    description:
      "Понятная навигация, каталог товаров и единый стиль оформления помогают легко ориентироваться на сайте.",
  },
  {
    number: "03",
    title: "Адаптивный дизайн",
    description:
      "Интерфейс предусматривает комфортное использование сайта на компьютерах, планшетах и смартфонах.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero container">
        <span className="eyebrow">ЗНАКОМСТВО С TECHSTORE</span>
        <h1>
          Технологии,
          <br />
          которые делают жизнь
          <br />
          <span>проще.</span>
        </h1>
        <p>
          TECHSTORE — учебный проект интернет-магазина
          электроники, созданный для демонстрации
          возможностей современных веб-технологий.
        </p>
        <Link href="/products" className="primary-button">
          Перейти в каталог →
        </Link>
      </section>

      <section className="about-story container">
        <div className="about-story-heading">
          <span className="eyebrow">НАША ИДЕЯ</span>
          <h2>Больше, чем просто каталог товаров</h2>
        </div>

        <div className="about-story-text">
          <p>
            Главная цель проекта — показать, как можно
            создать современное веб-приложение с удобным
            интерфейсом, логичной структурой и понятной
            навигацией.
          </p>
          <p>
            В основе TECHSTORE лежит концепция магазина
            электроники. Пользователь может просматривать
            ассортимент, знакомиться с товарами и
            перемещаться между разделами сайта.
          </p>
        </div>
      </section>

      <section className="about-advantages container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">НАШИ ПРИНЦИПЫ</span>
            <h2>Что важно в TECHSTORE</h2>
          </div>
        </div>

        <div className="advantages-grid">
          {advantages.map((item) => (
            <article className="advantage-card" key={item.number}>
              <span className="advantage-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-tech container">
        <div>
          <span className="eyebrow">ТЕХНОЛОГИИ ПРОЕКТА</span>
          <h2>Создано на базе современных инструментов</h2>
        </div>

        <div className="tech-list">
          <div><strong>Next.js</strong><span>Фреймворк для разработки веб-приложений</span></div>
          <div><strong>React</strong><span>Библиотека для создания интерфейсов</span></div>
          <div><strong>TypeScript</strong><span>Типизация и надёжность кода</span></div>
          <div><strong>CSS</strong><span>Оформление и адаптивная вёрстка</span></div>
        </div>
      </section>

      <section className="about-cta container">
        <span className="eyebrow">TECHSTORE</span>
        <h2>Откройте каталог техники</h2>
        <p>Познакомьтесь с ассортиментом нашего учебного магазина.</p>
        <Link href="/products" className="primary-button">
          Смотреть товары →
        </Link>
      </section>
    </main>
  );
}
