import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { useAuth } from "../context/AuthContext";
import "./Checkout.css";

const FREE_LIMIT = 999;

export default function Checkout() {
  const { cart, count, total, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ house: "", city: "", pincode: "" });
  const [payment, setPayment] = useState("UPI");
  const [locating, setLocating] = useState(false);

  const delivery = total >= FREE_LIMIT ? 0 : 49;
  const grandTotal = total + delivery;
  const progress = Math.min(100, (total / FREE_LIMIT) * 100);
  const icons = { UPI: "📱", Card: "💳", "Cash on Delivery": "💵" };

  const change = (e) =>
    setAddress({ ...address, [e.target.name]: e.target.value });

  const formatCard = (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})(?=.)/g, "$1 ");
  };

  const formatExpiry = (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4).replace(/(.{2})(?=.)/, "$1/");
  };

  const fillLocation = () => {
    if (!navigator.geolocation) return alert("Location not supported");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
          );
          if (!res.ok) throw new Error();
          const { address: a = {} } = await res.json();
          setAddress({
            house: [a.road, a.suburb || a.neighbourhood].filter(Boolean).join(", "),
            city: a.city || a.town || a.village || a.county || "",
            pincode: (a.postcode || "").replace(/\s/g, ""),
          });
        } catch {
          alert("Address dorakaledu, type cheyyandi");
        }
        setLocating(false);
      },
      () => {
        alert("Location permission ivvandi");
        setLocating(false);
      }
    );
  };

  const handleOrder = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(address.pincode)) {
      alert("Enter a valid 6-digit pincode");
      return;
    }
    placeOrder(cart, grandTotal, { address, payment });
    clearCart();
    navigate("/orders");
  };

  if (!user || cart.length === 0) {
    return (
      <section className="co-empty">
        <h2>{!user ? "Please sign in to continue" : "Your Cart is empty"}</h2>
        <button className="co-btn" onClick={() => navigate(!user ? "/login" : "/")}>
          {!user ? "Sign In" : "Continue Shopping"}
        </button>
      </section>
    );
  }

  return (
    <form className="co" onSubmit={handleOrder}>
      <div className="co-card">
        <h3>🏠 Delivery Address</h3>
        <button type="button" className="co-loc" onClick={fillLocation} disabled={locating}>
          {locating ? "Finding..." : "📍 Use my current location"}
        </button>
        <input name="house" placeholder="House no, Street" value={address.house} onChange={change} required />
        <input name="city" placeholder="City" value={address.city} onChange={change} required />
        <input name="pincode" placeholder="Pincode" value={address.pincode} onChange={change} required />

        <h3>Payment Method (Demo)</h3>
        {Object.keys(icons).map((method) => (
          <label key={method}>
            <input type="radio" checked={payment === method} onChange={() => setPayment(method)} />
            {icons[method]} {method}
          </label>
        ))}

        {payment === "UPI" && (
          <div key="upi">
            <input
              placeholder="UPI ID (ex: 9876543210@ybl)"
              pattern="[a-zA-Z0-9._\-]{2,}@[a-zA-Z]{2,}"
              title="Format: name@bank or number@bank"
              required
            />
          </div>
        )}

        {payment === "Card" && (
          <div key="card">
            <input placeholder="Card Holder Name" pattern="[A-Za-z ]{3,}" title="Letters only" required />
            <input
              placeholder="Card Number (1111 2222 3333 4444)"
              inputMode="numeric"
              pattern="([0-9]{4} ){3}[0-9]{4}"
              title="16 digits"
              onInput={formatCard}
              required
            />
            <input
              placeholder="Expiry Date (MM/YY)"
              inputMode="numeric"
              pattern="(0[1-9]|1[0-2])/[0-9]{2}"
              title="MM/YY"
              onInput={formatExpiry}
              required
            />
            <input type="password" placeholder="CVV" inputMode="numeric" pattern="[0-9]{3}" maxLength="3" required />
          </div>
        )}
      </div>

      <aside className="co-card co-summary">
        <h3>🛍️ Your Order ({count} items)</h3>
        <p className="co-free">
          {delivery ? `Add ₹${FREE_LIMIT - total} more for FREE delivery` : "🎉 You got FREE delivery!"}
        </p>
        <div className="co-bar">
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="co-items">
          {cart.map((item) => (
            <div className="co-item" key={item.id + (item.size || "")}>
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <small>
                  {item.size && `Size: ${item.size} · `}Qty: {item.qty}
                </small>
              </div>
              <strong>₹{item.price * item.qty}</strong>
            </div>
          ))}
        </div>

        <div className="co-row"><span>Subtotal</span><span>₹{total}</span></div>
        <div className="co-row"><span>Delivery</span><span>{delivery ? `₹${delivery}` : "FREE"}</span></div>
        <div className="co-row co-total"><span>Total</span><span>₹{grandTotal}</span></div>

        <button type="submit" className="co-btn">Place Order</button>
      </aside>
    </form>
  );
}