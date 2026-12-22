import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const items = products.filter((p) => wishlist.includes(p.id));

  if (items.length === 0) {
    return (
      <section className="wl">
        <h2>Your Wishlist is empty</h2>
        <button className="wl-btn" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="wl">
      <h2>My Wishlist ({items.length} items)</h2>

      <div className="wl-grid">
        {items.map((p) => (
          <div className="wl-card" key={p.id}>
            <img
              src={p.image}
              alt={p.name}
              onClick={() => navigate(`/product/${p.id}`)}
            />
            <h3>{p.name}</h3>
            <p className="wl-price">₹{p.price}</p>
            <button
              className="wl-btn"
              onClick={() => navigate(`/product/${p.id}`)}
            >
              View Product
            </button>
            <button
              className="wl-remove"
              onClick={() => toggleWishlist(p.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}