import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOrders } from "../context/OrdersContext";
import "./Orders.css";

export default function Orders() {
  const { orders, cancelOrder } = useOrders();
  const navigate = useNavigate();
  const [tab, setTab] = useState("active");

  const active = orders.filter((o) => o.status === "Placed");
  const history = orders.filter((o) => o.status !== "Placed");
  const list = tab === "active" ? active : history;

  if (orders.length === 0) {
    return (
      <section className="orders">
        <h2>No orders yet</h2>
        <button className="orders-btn" onClick={() => navigate("/")}>
          Start Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="orders">
      <h2>Returns & Orders</h2>

      <div className="order-tabs">
        <button className={tab === "active" ? "on" : ""} onClick={() => setTab("active")}>
          Active Orders ({active.length})
        </button>
        <button className={tab === "history" ? "on" : ""} onClick={() => setTab("history")}>
          History ({history.length})
        </button>
      </div>

      {list.length === 0 && <p>Ikkada orders levu.</p>}

      {list.map((o) => (
        <div className="order-box" key={o.id}>
          <div className="order-head">
            <div>
              <small>ORDER PLACED</small>
              <p>{o.date}</p>
            </div>
            <div>
              <small>TOTAL</small>
              <p>₹{o.total}</p>
            </div>
            <div>
              <small>ORDER ID</small>
              <p>{o.id}</p>
            </div>
          </div>

          <p className={o.status === "Cancelled" ? "order-status cancelled" : "order-status"}>
            {o.status}
          </p>

          {o.address && (
            <p>📍 {o.address.house}, {o.address.city} - {o.address.pincode}</p>
          )}
          {o.payment && <p>Payment: {o.payment}</p>}

          {o.items.map((item) => (
            <div className="order-item" key={item.id + (item.size || "")}>
              <img
                src={item.image}
                alt={item.name}
                onClick={() => navigate(`/product/${item.id}`)}
              />
              <div>
                <h3>{item.name}</h3>
                {item.size && <p>Size: {item.size}</p>}
                <p>Qty: {item.qty}</p>
                <p className="order-price">₹{item.price}</p>
              </div>
            </div>
          ))}

          {o.status === "Placed" && (
            <button className="order-cancel" onClick={() => cancelOrder(o.id)}>
              Cancel Order
            </button>
          )}
        </div>
      ))}
    </section>
  );
}