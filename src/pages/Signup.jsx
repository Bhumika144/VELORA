
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = signup(
        name.trim(),
        email.trim(),
        password
      );

      if (result?.success) {
        navigate("/dashboard");
      } else {
        setError(result?.message || "Unable to create your account.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      {/* Left visual section */}
      <section className="auth-visual auth-visual-signup">
        <Link to="/" className="auth-back">
          <ArrowLeft size={17} />
          Back to home
        </Link>

        <div className="auth-visual-content">
          <span className="auth-eyebrow">
            A LITTLE MORE YOU
          </span>

          <h1>
            Good style begins with a new story.
          </h1>

          <p>
            Find your everyday favourites. Make every outfit
            your own. Discover a style that feels like you.
          </p>

          <div className="signup-visual-note">
            <span></span>
            YOUR STYLE. YOUR STORY.
          </div>
        </div>

        <span className="auth-image-credit">
          VÉLORA — YOUR STYLE, YOUR STORY
        </span>
      </section>

      {/* Right signup section */}
      <section className="auth-panel">
        <Link to="/" className="auth-brand">
          VÉLORA<span>.</span>
        </Link>

        <div className="auth-form-wrap">
          <div className="auth-icon">
            <Sparkles size={21} />
          </div>

          <span className="auth-eyebrow">
            JOIN THE VÉLORA COMMUNITY
          </span>

          <h2>Create your account</h2>

          <p className="auth-subtitle">
            A world of effortless style is waiting for you.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            {/* Full name */}
            <label htmlFor="signup-name">
              Full name
            </label>

            <input
              id="signup-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              required
            />

            {/* Email */}
            <label htmlFor="signup-email">
              Email address
            </label>

            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />

            {/* Password */}
            <label htmlFor="signup-password">
              Password
            </label>

            <div className="password-field">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 6 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {/* Confirm password */}
            <label htmlFor="signup-confirm">
              Confirm password
            </label>

            <div className="password-field">
              <input
                id="signup-confirm"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Enter your password again"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {/* Error message */}
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}

              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>
        </div>

        <p className="auth-footer">
          MADE WITH ♡ BY BHUMIKA
        </p>
      </section>
    </main>
  );
}
