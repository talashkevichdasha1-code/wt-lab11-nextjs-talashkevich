
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Products() {
  return (
    <main className="container section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">TECHSTORE</span>
          <h1>Каталог товаров</h1>
          <p>Техника для работы, учёбы и повседневной жизни</p>
        </div>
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
    </main>
  );
}
