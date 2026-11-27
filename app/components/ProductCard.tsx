
type ProductCardProps = {
    name: string;
    price: number;
  };
  
  const productIcons: Record<string, string> = {
    Ноутбук: "💻",
    Мышь: "🖱️",
    Клавиатура: "⌨️",
  };
  
  export default function ProductCard({
    name,
    price,
  }: ProductCardProps) {
    return (
      <article className="product-card">
        <div className="product-image">
          <span className="product-category">TECHSTORE</span>
          <span className="product-emoji">
            {productIcons[name] || "📦"}
          </span>
        </div>
  
        <div className="product-info">
          <span className="product-label">ЭЛЕКТРОНИКА</span>
          <h3>{name}</h3>
  
          <div className="product-bottom">
            <strong>{price.toLocaleString("ru-RU")} BYN</strong>
            <span className="product-arrow">↗</span>
          </div>
        </div>
      </article>
    );
  }
  