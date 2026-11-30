
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Products() {
  return (
    <main className="memberships-page">
      <section className="memberships-hero">
        <div className="memberships-container">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            FITNESS CLUB / MEMBERSHIP
          </p>

          <div className="memberships-title-row">
            <div>
              <h1>
                ВЫБЕРИ СВОЙ
                <br />
                <span>АБОНЕМЕНТ.</span>
              </h1>

              <p className="memberships-subtitle">
                Подбери формат тренировок, который подходит
                твоим целям. Начни свой путь к результату
                вместе с FITNESS CLUB.
              </p>
            </div>

            <div className="memberships-counter">
              <strong>0{products.length}</strong>
              <span>ВАРИАНТА<br />АБОНЕМЕНТА</span>
            </div>
          </div>
        </div>
      </section>

      <section className="memberships-container memberships-content">
        <div className="memberships-section-heading">
          <div>
            <span className="eyebrow">НАШИ ПРЕДЛОЖЕНИЯ</span>
            <h2>ПЛАНЫ ПОСЕЩЕНИЯ</h2>
          </div>

          <p>
            Все возможности клуба — в одном абонементе.
            Выбирай подходящий уровень.
          </p>
        </div>

        <div className="membership-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              category={product.category}
              duration={product.duration}
              price={product.price}
              description={product.description}
              features={product.features}
              popular={product.popular}
            />
          ))}
        </div>

        <div className="memberships-note">
          <span>✳</span>
          <p>
            Нужна помощь с выбором? Обратись к сотруднику
            FITNESS CLUB, чтобы подобрать подходящий вариант.
          </p>
        </div>
      </section>
    </main>
  );
}
