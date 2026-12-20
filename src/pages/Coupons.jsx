
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/coupons.css";

const coupons = [
  {
    code: "WELCOME10",
    title: "A Little Welcome Gift",
    description: "Get 10% off your order.",
    type: "percentage",
    value: 10,
    maxDiscount: 300,
    minOrder: 999,
    expiry: "2027-01-31",
  },
  {
    code: "VELORA200",
    title: "A Special Treat",
    description: "Enjoy ₹200 off your purchase.",
    type: "flat",
    value: 200,
    minOrder: 1499,
    expiry: "2027-02-15",
  },
  {
    code: "STYLE15",
    title: "Style More, Save More",
    description: "Get 15% off up to ₹500.",
    type: "percentage",
    value: 15,
    maxDiscount: 500,
    minOrder: 2499,
    expiry: "2027-02-28",
  },
  {
    code: "FESTIVE300",
    title: "The Festive Edit",
    description: "Flat ₹300 off your order.",
    type: "flat",
    value: 300,
    minOrder: 1999,
    expiry: "2027-03-15",
  },
  {
    code: "LUXE20",
    title: "The Luxe Offer",
    description: "Get 20% off up to ₹750.",
    type: "percentage",
    value: 20,
    maxDiscount: 750,
    minOrder: 3999,
    expiry: "2027-03-31",
  },
  {
    code: "EXTRA50",
    title: "Extra Savings",
    description: "Get ₹50 off your purchase.",
    type: "flat",
    value: 50,
    minOrder: 499,
    expiry: "2027-04-30",
  },
];

function formatPrice(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function Coupons() {
  const navigate = useNavigate();

  const {
    subtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [error, setError] = useState("");

  function isExpired(coupon) {
    return new Date(`${coupon.expiry}T23:59:59`) < new Date();
  }

  function getDiscount(coupon) {
    if (coupon.type === "percentage") {
      return Math.min(
        (subtotal * coupon.value) / 100,
        coupon.maxDiscount
      );
    }

    return Math.min(coupon.value, subtotal);
  }

  function getUnavailableReason(coupon) {
    if (isExpired(coupon)) {
      return "This coupon has expired.";
    }

    if (subtotal < coupon.minOrder) {
      return `Add ${formatPrice(coupon.minOrder - subtotal)} more to unlock.`;
    }

    return "";
  }

  function handleApply(coupon) {
    setError("");

    if (subtotal <= 0) {
      setError("Add products to your bag before applying a coupon.");
      return;
    }

    if (isExpired(coupon)) {
      setError("Sorry, this coupon has expired.");
      return;
    }

    if (subtotal < coupon.minOrder) {
      setError(
        `Add ${formatPrice(coupon.minOrder - subtotal)} more to use this coupon.`
      );
      return;
    }

    applyCoupon({
      ...coupon,
      discount: Math.round(getDiscount(coupon)),
    });

    navigate("/bag");
  }

  function handleManualApply() {
    const enteredCode = couponCode.trim().toUpperCase();

    if (!enteredCode) {
      setError("Please enter a coupon code.");
      return;
    }

    const selectedCoupon = coupons.find(
      (coupon) => coupon.code === enteredCode
    );

    if (!selectedCoupon) {
      setError("Invalid coupon code. Please try another.");
      return;
    }

    handleApply(selectedCoupon);
  }

  function handleRemoveCoupon() {
    removeCoupon();
    setError("");
  }

  function formatExpiry(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const availableCoupons = coupons.filter(
    (coupon) => !getUnavailableReason(coupon)
  );

  const unavailableCoupons = coupons.filter(
    (coupon) => getUnavailableReason(coupon)
  );

  return (
    <div className="coupons-page">
      <div className="coupons-announcement">
        A LITTLE EXTRA SOMETHING · EXCLUSIVE VÉLORA PRIVILEGES
      </div>

      <header className="coupons-header">
        <button
          className="coupons-back"
          onClick={() => navigate("/bag")}
        >
          ← Back to Bag
        </button>

        <button
          className="coupons-logo"
          onClick={() => navigate("/")}
          aria-label="Go to VÉLORA home"
        >
          VÉLORA<span>.</span>
        </button>

        <span className="coupons-header-label">EXCLUSIVE OFFERS</span>
      </header>

      <main className="coupons-container">
        <section className="coupons-hero">
          <p className="coupons-eyebrow">A LITTLE SOMETHING FOR YOU</p>
          <h1>Offers &amp; <em>Privileges</em></h1>
          <p className="coupons-hero-description">
            Make your favourite finds even more special with
            thoughtfully curated offers.
          </p>
          <div className="coupons-hero-line" />
        </section>

        <section className="coupon-order-value">
          <div className="coupon-order-icon">✦</div>
          <div className="coupon-order-details">
            <span>YOUR CURRENT BAG VALUE</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <button
            className="coupon-view-bag"
            onClick={() => navigate("/bag")}
          >
            VIEW BAG <span>↗</span>
          </button>
        </section>

        {appliedCoupon && (
          <section className="applied-coupon">
            <div className="applied-coupon-icon">✓</div>
            <div className="applied-coupon-details">
              <span className="applied-label">COUPON SUCCESSFULLY APPLIED</span>
              <h3>{appliedCoupon.code}</h3>
              <p>
                You're saving{" "}
                <strong>{formatPrice(appliedCoupon.discount)}</strong> on
                this order.
              </p>
            </div>
            <button
              className="remove-coupon-button"
              onClick={handleRemoveCoupon}
            >
              REMOVE
            </button>
          </section>
        )}

        <section className="manual-coupon">
          <div className="manual-coupon-heading">
            <p className="coupons-eyebrow">HAVE A CODE?</p>
            <h2>Enter your coupon code</h2>
            <p>Unlock a little more joy with your next purchase.</p>
          </div>

          <div className="coupon-input-area">
            <div className="coupon-input-row">
              <input
                type="text"
                placeholder="ENTER COUPON CODE"
                value={couponCode}
                onChange={(event) => {
                  setCouponCode(event.target.value.toUpperCase());
                  setError("");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleManualApply();
                }}
                aria-label="Coupon code"
              />
              <button onClick={handleManualApply}>APPLY CODE ↗</button>
            </div>

            {error && (
              <p className="coupon-error" role="alert">
                <span>!</span> {error}
              </p>
            )}

            {appliedCoupon && (
              <p className="coupon-success">
                ✓ {appliedCoupon.code} is currently applied to your bag.
              </p>
            )}
          </div>
        </section>

        <section className="coupon-section">
          <div className="coupon-section-heading">
            <div>
              <p className="coupons-eyebrow">CURATED FOR YOU</p>
              <h2>Available Offers</h2>
            </div>
            <span className="coupon-count">
              {availableCoupons.length} OFFERS
            </span>
          </div>

          {availableCoupons.length === 0 ? (
            <div className="no-coupons">
              <span>✧</span>
              <h3>Your next little luxury awaits.</h3>
              <p>
                No offers are available for your current bag value.
                Explore more pieces to unlock exclusive savings.
              </p>
              <button onClick={() => navigate("/dashboard")}>
                EXPLORE COLLECTIONS ↗
              </button>
            </div>
          ) : (
            <div className="coupon-grid">
              {availableCoupons.map((coupon) => (
                <article className="coupon-card" key={coupon.code}>
                  <div className="coupon-card-top">
                    <span className="coupon-tag">VÉLORA EXCLUSIVE</span>
                    <span className="coupon-sparkle">✦</span>
                  </div>

                  <div className="coupon-discount">
                    {coupon.type === "percentage"
                      ? `${coupon.value}%`
                      : formatPrice(coupon.value)}
                    <small> OFF</small>
                  </div>

                  <h3>{coupon.title}</h3>
                  <p className="coupon-description">{coupon.description}</p>

                  <div className="coupon-card-divider">
                    <span />
                    <span className="coupon-divider-diamond">◆</span>
                    <span />
                  </div>

                  <div className="coupon-code-box">
                    <div>
                      <small>USE CODE</small>
                      <strong>{coupon.code}</strong>
                    </div>

                    <button
                      onClick={() => handleApply(coupon)}
                      disabled={appliedCoupon?.code === coupon.code}
                    >
                      {appliedCoupon?.code === coupon.code
                        ? "APPLIED ✓"
                        : "APPLY"}
                    </button>
                  </div>

                  <div className="coupon-terms">
                    <span>
                      Min. order {formatPrice(coupon.minOrder)}
                    </span>
                    <span>Valid till {formatExpiry(coupon.expiry)}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {unavailableCoupons.length > 0 && (
          <section className="coupon-section unavailable-section">
            <div className="coupon-section-heading">
              <div>
                <p className="coupons-eyebrow">MORE TO DISCOVER</p>
                <h2>Unlock More Offers</h2>
              </div>
              <span className="coupon-count">
                {unavailableCoupons.length} OFFERS
              </span>
            </div>

            <div className="coupon-grid">
              {unavailableCoupons.map((coupon) => (
                <article
                  className="coupon-card coupon-disabled"
                  key={coupon.code}
                >
                  <div className="coupon-card-top">
                    <span className="coupon-tag">VÉLORA EXCLUSIVE</span>
                    <span className="coupon-sparkle">✦</span>
                  </div>

                  <div className="coupon-discount">
                    {coupon.type === "percentage"
                      ? `${coupon.value}%`
                      : formatPrice(coupon.value)}
                    <small> OFF</small>
                  </div>

                  <h3>{coupon.title}</h3>
                  <p className="coupon-description">{coupon.description}</p>

                  <div className="coupon-card-divider">
                    <span />
                    <span className="coupon-divider-diamond">◆</span>
                    <span />
                  </div>

                  <div className="coupon-code-box">
                    <div>
                      <small>USE CODE</small>
                      <strong>{coupon.code}</strong>
                    </div>
                    <button disabled>LOCKED</button>
                  </div>

                  <p className="coupon-unavailable-reason">
                    {getUnavailableReason(coupon)}
                  </p>

                  <div className="coupon-terms">
                    <span>
                      Min. order {formatPrice(coupon.minOrder)}
                    </span>
                    <span>Valid till {formatExpiry(coupon.expiry)}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="coupon-bottom-note">
          <span>✧</span>
          <p>
            A thoughtful purchase deserves a thoughtful reward.
            <strong> Enjoy shopping with VÉLORA.</strong>
          </p>
        </section>

        <footer className="coupons-footer">
          <button onClick={() => navigate("/")}>VÉLORA.</button>
          <span>MADE WITH ♡ FOR THE LOVE OF STYLE</span>
          <button onClick={() => navigate("/bag")}>BACK TO BAG ↑</button>
        </footer>
      </main>
    </div>
  );
}

export default Coupons;
