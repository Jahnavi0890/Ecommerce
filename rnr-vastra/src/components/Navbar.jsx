import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { products } from "../data/products";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const { count } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [show, setShow] = useState(false);

  const clean = (t) =>
    t.toLowerCase().replace(/th/g, "t").replace(/ee/g, "i").replace(/s\b/g, "");

  const names = [
    ...new Set([
      "Kurtis", "Sarees", "Kids", "Ethnic Wear", "Men", "Women",
      ...products.map((p) => p.name),
    ]),
  ];

  const words = clean(query).split(" ").filter(Boolean);
  const suggestions =
    words.length === 0
      ? []
      : names.filter((n) => words.every((w) => clean(n).includes(w))).slice(0, 5);

  const goSearch = (text, category = "All") => {
    if (!text.trim()) return;
    setQuery(text);
    setShow(false);
    navigate(`/search?q=${encodeURIComponent(text)}&cat=${category}`);
  };

  const handleSearch = () => goSearch(query, cat);

  const goCategories = (name) => {
    navigate("/", { state: { highlight: name, t: Date.now() } });
  };

  return (
    <header>
      <div className="nav-top">
        <div
          className="nav-logo"
          onClick={() => navigate("/")}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            src="/images/logo.png"
            alt="RNR Vastra"
            style={{ height: "46px", width: "auto" }}
          />
          <div>
            RNR <span>VASTRA</span>
          </div>
        </div>

        <div className="nav-search">
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option>All</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
            <option>Sarees</option>
            <option>Kurtis</option>
            <option>Ethnic Wear</option>
          </select>
          <input
            type="text"
            placeholder="Search for sarees, kurtas, shirts..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShow(true);
            }}
            onFocus={() => setShow(true)}
            onBlur={() => setShow(false)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch}>🔍</button>

          {show && suggestions.length > 0 && (
            <div className="nav-suggest">
              {suggestions.map((s) => (
                <div
                  key={s}
                  className="nav-suggest-item"
                  onMouseDown={() => goSearch(s)}
                >
                  🔍 {s}
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          className="nav-item nav-account"
          onClick={() => !user && navigate("/login")}
          style={{ cursor: "pointer" }}
        >
          <small>Hello, {user ? user.name : "Sign in"}</small>
          <b>Account ▾</b>
          {user && (
            <div className="account-menu">
              <div onClick={() => navigate("/orders")}>My Orders</div>
              <div onClick={() => navigate("/wishlist")}>My Wishlist</div>
              <div onClick={logout}>Sign Out</div>
            </div>
          )}
        </div>

        <div
          className="nav-item"
          onClick={() => navigate("/orders")}
          style={{ cursor: "pointer" }}
        >
          <small>Returns</small>
          <b>& Orders</b>
        </div>

        <div
          className="nav-cart"
          onClick={() => navigate("/wishlist")}
          style={{ cursor: "pointer" }}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="#ff4d88"
            stroke="#ff4d88"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>{" "}
          <b>{wishlist.length}</b>
        </div>

        <div
          className="nav-cart"
          onClick={() => navigate("/cart")}
          style={{ cursor: "pointer" }}
        >
          🛒 <b>{count}</b>
        </div>
      </div>

      <div className="nav-bottom">
        <span onClick={() => goCategories()}>☰ All</span>
        {["Men", "Women", "Kids", "Sarees", "Kurtis", "Ethnic Wear"].map((c) => (
          <span key={c} onClick={() => goCategories(c)} style={{ cursor: "pointer" }}>
            {c}
          </span>
        ))}
        <span onClick={() => navigate("/deals")} style={{ cursor: "pointer" }}>
          Today's Deals
        </span>
        <span onClick={() => navigate("/new-arrivals")} style={{ cursor: "pointer" }}>
          New Arrivals
        </span>
      </div>
    </header>
  );
}

export default Navbar;