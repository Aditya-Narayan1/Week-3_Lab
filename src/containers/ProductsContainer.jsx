import { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import ProductSkeleton from "../components/ProductSkeleton";

/* Closure: remembers attempts + last fetch time */
const createFetchTracker = () => {
  let attempts = 0;
  let lastFetchTime = null;

  return {
    recordAttempt: () => {
      attempts += 1;
      lastFetchTime = new Date().toLocaleString();
    },
    getAttempts: () => attempts,
    getLastFetchTime: () => lastFetchTime,
  };
};

const fetchTracker = createFetchTracker();

export default function ProductsContainer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attemptInfo, setAttemptInfo] = useState({
    attempts: 0,
    lastFetchTime: "Not fetched yet",
  });

  useEffect(() => {
    async function fetchProductsAsyncAwait() {
      try {
        setLoading(true);
        setError("");

        fetchTracker.recordAttempt();

        // Async/Await fetch
        const res = await fetch("https://dummyjson.com/products");

        if (!res.ok) {
          throw new Error("API request failed");
        }

        const data = await res.json();

        setProducts(data.products);

        setAttemptInfo({
          attempts: fetchTracker.getAttempts(),
          lastFetchTime: fetchTracker.getLastFetchTime(),
        });
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchProductsAsyncAwait();
  }, []);

  // While loading → skeleton UI
  if (loading) {
    return (
      <div>
        <div className="topBar">
          <h1>🛒 Product Listing</h1>
          <p>Loading products... please wait</p>
        </div>

        <ProductSkeleton count={8} />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="errorBox">
        <h2>❌ Failed to load products</h2>
        <p>{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="btn"
        >
          Retry
        </button>
      </div>
    );
  }

  // Success UI
  return (
    <div>
      <div className="topBar">
        <h1>🛒 Product Listing</h1>

        <p className="meta">
          Attempts: <b>{attemptInfo.attempts}</b> | Last Fetch:{" "}
          <b>{attemptInfo.lastFetchTime}</b>
        </p>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
