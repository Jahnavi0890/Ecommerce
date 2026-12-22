import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <svg
        className="footer-wave"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C240,90 480,0 720,40 C960,80 1200,10 1440,40 L1440,0 L0,0 Z"
          fill="#faf6f1"
        />
      </svg>

      <div className="footer-content">
        <div className="footer-col footer-brand">
          <img src="/images/logo.png" alt="RNR Vastra" className="footer-logo" />
          <h3>
            RNR <span>VASTRA</span>
          </h3>
          <p className="footer-script">Woven for You</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/category/Men">Men</Link>
          <Link to="/category/Women">Women</Link>
          <Link to="/category/Kids">Kids</Link>
          <Link to="/category/Sarees">Sarees</Link>
          <Link to="/deals">Today's Deals</Link>
          <Link to="/new-arrivals">New Arrivals</Link>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <a href="tel:+919999999999" className="footer-contact">
            <span className="footer-icon">📞</span> +91 99999 99999
          </a>
          <a href="mailto:rnrvastra@gmail.com" className="footer-contact">
            <span className="footer-icon">✉️</span> rnrvastra@gmail.com
          </a>
          <a
            href="https://www.instagram.com/your_insta_id"
            target="_blank"
            rel="noreferrer"
            className="footer-contact"
          >
            <span className="footer-icon">📸</span> @your_insta_id
          </a>
        </div>
      </div>

      <p className="footer-copy">© 2026 RNR Vastra. All rights reserved.</p>
    </footer>
  );
}