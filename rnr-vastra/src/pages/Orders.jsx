import { useNavigate } from "react-router-dom";
import { useOrders } from "../context/OrdersContext";
import "./Orders.css";

export default function Orders() {
  const { orders, cancelOrder } = useOrders();
  const navigate = useNavigate();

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

      {orders.map((o) => (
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

          <p
            className={
              o.status === "Cancelled" ? "order-status cancelled" : "order-status"
            }
          >
            {o.status}
          </p>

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
            <button
              className="order-cancel"
              onClick={() => cancelOrder(o.id)}
            >
              Cancel Order
            </button>
          )}
        </div>
      ))}
    </section>
  );
}