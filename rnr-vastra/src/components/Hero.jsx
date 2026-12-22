import { useState, useEffect } from "react";
import "./Hero.css";

const items = [
  "/images/banner1.jpeg",
  "/images/banner2.jpeg",
  "/images/banner3.jpeg",
  "/images/banner4.jpeg",
];

const features = [
  {
    icon: "🚚",
    title: "Free Shipping",
    text: "On Orders Above ₹999",
    details:
      "Free delivery on all orders above ₹999. Orders below ₹999 have a small shipping charge. Delivery takes 4-7 working days.",
  },
  {
    icon: "🛡️",
    title: "Secure Payments",
    text: "100% Secure",
    details:
      "Your payments are 100% safe. We use secure encryption and never store your card details.",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
    text: "Always Here",
    details:
      "Our support team is available any time to help with orders, delivery and other questions.",
  },
  {
    icon: "🎁",
    title: "Easy Returns",
    text: "Hassle-Free",
    details:
      "Return your order easily within 7 days of delivery. Refund is processed after we receive the item.",
  },
];

export default function Hero() {
  const n = items.length;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const next = () => setCurrent((c) => (c + 1) % n);
  const prev = () => setCurrent((c) => (c - 1 + n) % n);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const shopNow = () => {
    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
  };

  // pos0..pos3 : center card = pos1
  const cards = [0, 1, 2, 3].map((pos) => {
    const idx = (current + pos - 1 + n) % n;
    return { idx, pos, src: items[idx] };
  });

  return (
    <>
      <section
        className="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="hero-left">
          <p className="hero-tag">
            <span className="line"></span>TIMELESS ELEGANCE<span className="line"></span>
          </p>
          <h1 className="hero-title">
            RNR <span>VASTRA</span>
          </h1>
          <h2 className="hero-script">Woven for You</h2>
          <p className="hero-text">
            Discover fashion that celebrates your style.
            <br />
            Explore our latest clothing collections.
          </p>
          <button className="hero-btn" onClick={shopNow}>
            SHOP NOW &nbsp;→
          </button>
        </div>

        <div className="hero-cards">
          {cards
            .slice()
            .sort((a, b) => a.idx - b.idx)
            .map((c) => (
              <div key={c.idx} className={`hero-card pos${c.pos}`}>
                <img src={c.src} alt="" />
              </div>
            ))}
        </div>

        <button className="hero-arrow left" onClick={prev}>‹</button>
        <button className="hero-arrow right" onClick={next}>›</button>

        <div className="hero-dots">
          {items.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === current ? "active" : ""}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </section>

      <div className="features">
        {features.map((f, i) => (
          <div
            className="feature"
            key={i}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            style={{ cursor: "pointer" }}
          >
            <span className="feature-icon">{f.icon}</span>
            <div>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>

            {openIndex === i && (
              <div className="feature-bubble">
                <b>{f.title}</b>
                <p>{f.details}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}