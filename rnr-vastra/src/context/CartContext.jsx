import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext();
const MAX_ITEMS = 30;
const API = "http://localhost:5000/api/cart";

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [loadedFor, setLoadedFor] = useState(null);

  // login ayyaka DB nundi cart techukovadam
  useEffect(() => {
    if (!user) {
      setCart([]);
      setLoadedFor(null);
      return;
    }
    fetch(API, { credentials: "include" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setCart(data.items);
        setLoadedFor(user.id);
      })
      .catch(() => console.log("Cart load failed"));
  }, [user?.id]);

  // cart maarithe DB lo save cheyyadam
  useEffect(() => {
    if (!user || loadedFor !== user.id) return;
    fetch(API, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ items: cart }),
    }).catch(() => console.log("Cart save failed"));
  }, [cart, loadedFor]);

  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  const addToCart = (product) => {
    const found = cart.find(
      (i) => i.id === product.id && i.size === product.size
    );
    if (found) {
      alert("Already in cart");
      return false;
    }
    if (count >= MAX_ITEMS) {
      alert("Cart is full! Maximum 30 products allowed.");
      return false;
    }
    setCart((prev) => [...prev, { ...product, qty: 1 }]);
    return true;
  };

  const removeFromCart = (id, size) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.size === size)));
  };

  const changeQty = (id, size, change) => {
    if (change > 0 && count >= MAX_ITEMS) {
      alert("Cart is full! Maximum 30 products allowed.");
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.id === id && i.size === size
          ? { ...i, qty: Math.max(1, i.qty + change) }
          : i
      )
    );
  };

  const clearCart = () => setCart([]);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, count, addToCart, removeFromCart, changeQty, total, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);