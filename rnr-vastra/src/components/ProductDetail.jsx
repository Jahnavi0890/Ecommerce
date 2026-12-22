import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [active, setActive] = useState(0);
  const [size, setSize] = useState(null);
  const [error, setError] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="pd-empty">Product not found</p>;

  const images = product.images || [product.image];
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = () => {
    if (product.sizes && !size) {
      setError(true);
      return false;
    }
    setError(false);
        return addToCart({ ...product, size });
  };

  const handleBuyNow = () => {
    if (handleAdd()) navigate("/cart");
  };

  return (
    <section className="pd">
      <button className="pd-back" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="pd-box">
        <div className="pd-gallery">
          <div className="pd-thumbs">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={product.name}
                className={i === active ? "pd-thumb active" : "pd-thumb"}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
          <img className="pd-img" src={images[active]} alt={product.name} />
        </div>

        <div className="pd-info">
          <p className="pd-cat">{product.category}</p>
          <h2>{product.name}</h2>
          {product.description && <p className="pd-desc">{product.description}</p>}

          <div className="pd-price-row">
            <span className="pd-discount">-{discount}%</span>
            <span className="pd-price">₹{product.price}</span>
          </div>
          <p className="pd-mrp">
            M.R.P.: <s>₹{product.mrp}</s>
          </p>
          <p className="pd-tax">Inclusive of all taxes</p>

          {product.sizes && (
            <div className="pd-sizes">
              <p><b>Select Size:</b></p>
              <div className="pd-size-list">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={s === size ? "pd-size active" : "pd-size"}
                    onClick={() => {
                      setSize(s === size ? null : s);
                      setError(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && <p style={{ color: "red" }}>Please select a size</p>}

          <div className="pd-actions">
            <button className="pd-btn" onClick={handleAdd}>
              Add to Cart
            </button>
            <button className="pd-btn pd-buy" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>

          <div className="pd-offers">
            <h4>Offers</h4>
            <div className="pd-offer-list">
              <div className="pd-offer">
                <b>Cashback</b>
                <p>Upto ₹25 cashback on your first order</p>
              </div>
              <div className="pd-offer">
                <b>Bank Offer</b>
                <p>Upto ₹2,500 discount on select credit cards</p>
              </div>
              <div className="pd-offer">
                <b>Partner Offers</b>
                <p>5% off on any 3 items</p>
              </div>
            </div>
          </div>

          <div className="pd-services">
            <div><span>🔄</span><p>10 days Return</p></div>
            <div><span>💵</span><p>Pay on Delivery</p></div>
            <div><span>🚚</span><p>Free Delivery</p></div>
            <div><span>🏆</span><p>Top Brand</p></div>
            <div><span>🔒</span><p>Secure Payment</p></div>
          </div>
        </div>
      </div>

      {product.about && (
        <div className="pd-more">
          <h3>About this item</h3>
          <ul>
            {product.about.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}

      {product.details && (
        <div className="pd-more">
          <h3>Item details</h3>
          <table className="pd-table">
            <tbody>
              {Object.entries(product.details).map(([key, value]) => (
                <tr key={key}>
                  <td><b>{key}</b></td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}