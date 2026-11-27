
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <main>
      <section className="hero container">
        <div className="hero-content">
          <span className="eyebrow">
            ОБЗОРНАЯ РАБОТА ПО NEXT.JS
          </span>

          <h1>
            Технологии
            <br />
            для современной
            <br />
            жизни<span>.</span>
          </h1>

          <p>
            Разработка современных веб-приложений
            с использованием React и Next.js.
            Добро пожаловать в TECHSTORE —
            пространство современных технологий.
          </p>

          <Link href="/products" className="primary-button">
            Перейти в каталог →
          </Link>
        </div>

        <div className="hero-image">
          <div className="hero-image-label">
            <span>TECHSTORE</span>
            <strong>Technology. Simplicity. Comfort.</strong>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">НАШ АССОРТИМЕНТ</span>
            <h2>Популярные товары</h2>
          </div>

          <Link href="/products">
            Смотреть все →
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </section>

      <section className="about-block container">
        <span className="eyebrow">О ПРОЕКТЕ</span>
        <h2>Современный подход к веб-разработке</h2>
        <p>
          TECHSTORE — учебный проект, демонстрирующий
          разработку веб-приложения с помощью React
          и Next.js. Проект знакомит с возможностями
          современных веб-технологий и принципами
          создания интернет-магазинов.
        </p>
      </section>
    </main>
  );
}
