import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./Products.css";

export default function Products({ category, list, title, sub }) {
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const [sizes, setSizes] = useState({});
  const [errors, setErrors] = useState({});

  if (!category && !list) return null;

  const filtered = list || products.filter((p) => p.category === category);

  const pickSize = (id, s) => {
    setSizes((prev) => ({ ...prev, [id]: prev[id] === s ? null : s }));
    setErrors((prev) => ({ ...prev, [id]: false }));
  };

  const handleAdd = (p) => {
    if (p.sizes && !sizes[p.id]) {
      setErrors((prev) => ({ ...prev, [p.id]: true }));
      return;
    }
    addToCart({ ...p, size: sizes[p.id] || null });
  };

  return (
    <section className="products" id="products">
      <p className="products-sub">{sub || "OUR COLLECTION"}</p>
      <h2 className="products-title">{title || category}</h2>

      {filtered.length === 0 ? (
        <p>Products coming soon...</p>
      ) : (
        <div className="products-grid">
          {filtered.map((p) => (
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

              {p.isNew && <span className="new-badge">NEW</span>}

              <div className="product-img">
                <img src={p.image} alt={p.name} />
              </div>
              <h3>{p.name}</h3>
              <p className="product-price">
                ₹{p.price}{" "}
                <span className="product-mrp">₹{p.mrp}</span>{" "}
                <span className="product-off">{p.discount}% off</span>
              </p>

              {p.sizes && (
                <div
                  className="card-sizes"
                  onClick={(e) => e.stopPropagation()}
                >
                  {p.sizes.map((s) => (
                    <button
                      key={s}
                      className={
                        sizes[p.id] === s ? "card-size active" : "card-size"
                      }
                      onClick={() => pickSize(p.id, s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {errors[p.id] && (
                <p className="card-error">Please select a size</p>
              )}

              <button
                className="product-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAdd(p);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
} 