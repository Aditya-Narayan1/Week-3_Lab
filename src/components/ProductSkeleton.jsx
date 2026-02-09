export default function ProductSkeleton({ count = 6 }) {
  return (
    <div className="grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card skeletonCard">
          <div className="skeletonImg"></div>
          <div className="skeletonLine"></div>
          <div className="skeletonLine small"></div>
        </div>
      ))}
    </div>
  );
}
