
type ProductCardProps = {
  name: string;
  category: string;
  duration: string;
  price: number;
  description: string;
  features: string[];
  popular: boolean;
};

export default function ProductCard({
  name,
  category,
  duration,
  price,
  description,
  features,
  popular,
}: ProductCardProps) {
  return (
    <article
      className={`membership-card ${
        popular ? "membership-card-popular" : ""
      }`}
    >
      <div className="membership-card-top">
        <span className="membership-category">{category}</span>
        {popular && <span className="membership-star">★</span>}
      </div>

      <div className="membership-name">{name}</div>

      <p className="membership-description">{description}</p>

      <div className="membership-duration">
        <span>СРОК ДЕЙСТВИЯ</span>
        <strong>{duration}</strong>
      </div>

      <div className="membership-price">
        <strong>{price}</strong>
        <span>BYN</span>
      </div>

      <div className="membership-divider" />

      <span className="membership-includes">ЧТО ВХОДИТ</span>

      <ul className="membership-features">
        {features.map((feature) => (
          <li key={feature}>
            <span>✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <div className="membership-card-bottom">
        <span>FITNESS CLUB</span>
        <span>#{String(price).padStart(3, "0")}</span>
      </div>
    </article>
  );
}
