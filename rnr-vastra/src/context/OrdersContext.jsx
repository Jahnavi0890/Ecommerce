import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const OrdersContext = createContext();
const API = "http://localhost:5000/api/orders";

export function OrdersProvider({ children }) {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loadedFor, setLoadedFor] = useState(null);

  // login ayyaka DB nundi orders techukovadam
  useEffect(() => {
    if (!user) {
      setOrders([]);
      setLoadedFor(null);
      return;
    }
    fetch(API, { credentials: "include" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setOrders(data.items);
        setLoadedFor(user.id);
      })
      .catch(() => console.log("Orders load failed"));
  }, [user?.id]);

  // orders maarithe DB lo save cheyyadam
  useEffect(() => {
    if (!user || loadedFor !== user.id) return;
    fetch(API, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ items: orders }),
    }).catch(() => console.log("Orders save failed"));
  }, [orders, loadedFor]);

  const placeOrder = (items, total, details) => {
    const order = {
      id: "RNR" + Date.now().toString().slice(-8),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      items,
      total,
      status: "Placed",
      ...details,
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  };

  const cancelOrder = (id) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o))
    );
  };

  return (
    <OrdersContext.Provider value={{ orders, placeOrder, cancelOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);