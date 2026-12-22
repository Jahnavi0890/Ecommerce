import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext();
const API = "http://localhost:5000/api/wishlist";

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loadedFor, setLoadedFor] = useState(null);

  // login ayyaka DB nundi wishlist techukovadam
  useEffect(() => {
    if (!user) {
      setWishlist([]);
      setLoadedFor(null);
      return;
    }
    fetch(API, { credentials: "include" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setWishlist(data.items);
        setLoadedFor(user.id);
      })
      .catch(() => console.log("Wishlist load failed"));
  }, [user?.id]);

  // wishlist maarithe DB lo save cheyyadam
  useEffect(() => {
    if (!user || loadedFor !== user.id) return;
    fetch(API, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ items: wishlist }),
    }).catch(() => console.log("Wishlist save failed"));
  }, [wishlist, loadedFor]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);