export default function ProductCard({ title, price, rating, thumbnail }) {
  return (
    <div className="card">
      <img src={thumbnail} alt={title} className="thumb" />

      <h2>{title}</h2>

      <p className="price">₹ {price}</p>
      <p className="rating">⭐ {rating}</p>
    </div>
  );
}
