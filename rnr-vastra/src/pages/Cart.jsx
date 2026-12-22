import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import "./Cart.css";

export default function Cart() {
  const { cart, count, removeFromCart, changeQty, total, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  const handleBuy = () => {
    placeOrder(cart, total);
    clearCart();
    navigate("/orders");
  };

  if (cart.length === 0) {
    return (
      <section className="cart">
        <h2>Your Cart is empty</h2>
        <button className="cart-btn" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="cart">
      <h2>Shopping Cart ({count} items)</h2>

      <div className="cart-box">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id + (item.size || "")}>
              <img src={item.image} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                {item.size && <p>Size: {item.size}</p>}
                <p className="cart-price">₹{item.price}</p>

                <div className="cart-qty">
                  <button onClick={() => changeQty(item.id, item.size, -1)}>
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => changeQty(item.id, item.size, 1)}>
                    +
                  </button>
                </div>

                <button
                  className="cart-remove"
                  onClick={() => removeFromCart(item.id, item.size)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <p>Items: {count}</p>
          <p className="cart-total">Total: ₹{total}</p>
          <button className="cart-btn" onClick={handleBuy}>
            Proceed to Buy
          </button>
        </div>
      </div>
    </section>
  );
}