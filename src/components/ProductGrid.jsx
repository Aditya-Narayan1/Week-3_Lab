import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          title={p.title}
          price={p.price}
          rating={p.rating}
          thumbnail={p.thumbnail}
        />
      ))}
    </div>
  );
}
