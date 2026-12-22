import { useSearchParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import "../components/Products.css";

export default function Search() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useWishlist();

    const clean = (text) =>
    text
      .toLowerCase()
      .replace(/th/g, "t")
      .replace(/ee/g, "i")
      .replace(/s\b/g, "");

  const words = clean(params.get("q") || "")
    .split(" ")
    .filter(Boolean);
  const cat = params.get("cat") || "All";

  const results = products.filter((p) => {
    const text = clean(p.name + " " + p.category);
    return (
      (cat === "All" || p.category === cat) &&
      words.every((w) => text.includes(w))
    );
  });
  return (
    <section className="products">
      <p className="products-sub">SEARCH RESULTS</p>
      <h2 className="products-title">"{params.get("q")}"</h2>

      {results.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="products-grid">
          {results.map((p) => (
            <div
              className="product-card"
              key={p.id}
              onClick={() => navigate(`/product/${p.id}`)}
              style={{ cursor: "pointer" }}
            >
              <button
                className="wish-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(p.id);
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="26"
                  height="26"
                  fill={wishlist.includes(p.id) ? "#d4145a" : "none"}
                  stroke="#d4145a"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                >
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                </svg>
              </button>

              <div className="product-img">
                <img src={p.image} alt={p.name} />
              </div>
              <h3>{p.name}</h3>
              <p className="product-price">₹{p.price}</p>
              <button className="product-btn">View Product</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}