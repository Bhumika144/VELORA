
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const result = login(email.trim(), password);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-visual auth-visual-login">
        <Link to="/" className="auth-back">
          <ArrowLeft size={17} /> Back to home
        </Link>

        <div className="auth-visual-content">
          <span className="auth-eyebrow">THE ART OF EVERYDAY STYLE</span>
          <h1>Style is a way to say who you are.</h1>
          <p>Discover pieces that feel like you. Welcome back to VÉLORA.</p>
        </div>

        <span className="auth-image-credit">VÉLORA — YOUR STYLE, YOUR STORY</span>
      </section>

      <section className="auth-panel">
        <Link to="/" className="auth-brand">VÉLORA<span>.</span></Link>

        <div className="auth-form-wrap">
          <div className="auth-icon"><Sparkles size={21} /></div>
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="auth-subtitle">
            Your next favourite look is just a click away.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />

            <div className="auth-label-row">
              <label htmlFor="login-password">Password</label>
            </div>

            <div className="password-field">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit">
              SIGN IN <span>→</span>
            </button>
          </form>

          <p className="auth-switch">
            New to VÉLORA? <Link to="/signup">Create an account</Link>
          </p>
        </div>

        <p className="auth-footer">MADE WITH ♡ BY BHUMIKA</p>
      </section>
    </main>
  );
}
