import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

const newCaptcha = () => ({
  a: Math.floor(Math.random() * 9) + 1,
  b: Math.floor(Math.random() * 9) + 1,
});

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [captcha, setCaptcha] = useState(newCaptcha());
  const [captchaAns, setCaptchaAns] = useState("");
  const [error, setError] = useState("");
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const refreshCaptcha = () => {
    setCaptcha(newCaptcha());
    setCaptchaAns("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isSignup && !/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    if (isSignup && form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (Number(captchaAns) !== captcha.a + captcha.b) {
      setError("Captcha is wrong, try again");
      refreshCaptcha();
      return;
    }

    const result = isSignup
      ? await signup(form)
      : await login(form.email, form.password);

    if (result.ok) navigate("/");
    else {
      setError(result.message);
      refreshCaptcha();
    }
  };

  return (
    <div className="auth-page">
      <span className="leaf leaf1">🌿</span>
      <span className="leaf leaf2">🍃</span>
      <span className="leaf leaf3">🌿</span>

      <div className="auth-card">
        <div className="auth-brand">
          RNR <span>VASTRA</span>
        </div>
        <p className="auth-tag">Elegance in every thread</p>

        <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
        <p className="auth-sub">
          {isSignup
            ? "Join us to start your journey"
            : "Login to continue your journey"}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <div className="auth-row">
                <div className="field">
                  <span className="field-icon">👤</span>
                  <input
                    name="firstName"
                    placeholder="First name *"
                    value={form.firstName}
                    onChange={change}
                    required
                  />
                </div>
                <div className="field">
                  <span className="field-icon">👤</span>
                  <input
                    name="lastName"
                    placeholder="Last name *"
                    value={form.lastName}
                    onChange={change}
                    required
                  />
                </div>
              </div>
              <div className="field">
                <span className="field-icon">📱</span>
                <input
                  name="phone"
                  type="tel"
                  placeholder="Mobile number *"
                  maxLength={10}
                  value={form.phone}
                  onChange={change}
                  required
                />
              </div>
            </>
          )}

          <div className="field">
            <span className="field-icon">✉️</span>
            <input
              name="email"
              type="email"
              placeholder="Email address *"
              value={form.email}
              onChange={change}
              required
            />
          </div>

          <div className="field">
            <span className="field-icon">🔒</span>
            <input
              name="password"
              type={showPass ? "text" : "password"}
              placeholder={isSignup ? "Password (min 8 characters) *" : "Password *"}
              value={form.password}
              onChange={change}
              required
            />
            <span
              className="field-eye"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? "🙈" : "👁️"}
            </span>
          </div>

          {!isSignup && <p className="auth-forgot">Forgot Password?</p>}

          <div className="captcha-box">
            <span className="captcha-q">
              {captcha.a} + {captcha.b} = ?
            </span>
            <input
              type="number"
              placeholder="Answer"
              value={captchaAns}
              onChange={(e) => setCaptchaAns(e.target.value)}
              required
            />
            <button
              type="button"
              className="captcha-refresh"
              onClick={refreshCaptcha}
            >
              ↻
            </button>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit">
            {isSignup ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <div className="social-row">
          <button type="button" className="social-btn">G</button>
          <button type="button" className="social-btn">A</button>
          <button type="button" className="social-btn">f</button>
        </div>

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
              refreshCaptcha();
            }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </span>
        </p>

        <div className="auth-badges">
          <span>🚚 Free Shipping</span>
          <span>🔐 Secure Checkout</span>
          <span>↩️ Easy Returns</span>
        </div>
      </div>
    </div>
  );
}