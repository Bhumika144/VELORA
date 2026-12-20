
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/coupons.css";

const coupons = [
  {
    code: "WELCOME10",
    title: "A Little Welcome Gift",
    description: "Enjoy 10% off your order and make your first VÉLORA experience special.",
    type: "percentage",
    value: 10,
    maxDiscount: 300,
    minOrder: 999,
    expiry: "2027-01-31",
    tag: "WELCOME OFFER",
  },
  {
    code: "VELORA200",
    title: "A Special Treat",
    description: "Take a little more home with an instant ₹200 saving.",
    type: "flat",
    value: 200,
    minOrder: 1499,
    expiry: "2027-02-15",
    tag: "MEMBER FAVOURITE",
  },
  {
    code: "STYLE15",
    title: "Style More, Save More",
    description: "Enjoy 15% off your favourite styles, up to ₹500.",
    type: "percentage",
    value: 15,
    maxDiscount: 500,
    minOrder: 2499,
    expiry: "2027-02-28",
    tag: "BEST VALUE",
  },
  {
    code: "FESTIVE300",
    title: "The Festive Edit",
    description: "A flat ₹300 off to celebrate the season in style.",
    type: "flat",
    value: 300,
    minOrder: 1999,
    expiry: "2027-03-15",
    tag: "SEASONAL OFFER",
  },
  {
    code: "LUXE20",
    title: "The Luxe Offer",
    description: "Unlock 20% savings on a premium purchase, up to ₹750.",
    type: "percentage",
    value: 20,
    maxDiscount: 750,
    minOrder: 3999,
    expiry: "2027-03-31",
    tag: "PREMIUM OFFER",
  },
  {
    code: "EXTRA50",
    title: "Extra Savings",
    description: "Enjoy an additional ₹50 off your shopping bag.",
    type: "flat",
    value: 50,
    minOrder: 499,
    expiry: "2027-04-30",
    tag: "LITTLE EXTRA",
  },
];

const formatPrice = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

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
  const [copiedCode, setCopiedCode] = useState("");
  const [notice, setNotice] = useState("");

  const isEmpty = subtotal <= 0;

  function isExpired(coupon) {
    return new Date(`${coupon.expiry}T23:59:59`) < new Date();
  }

  function calculateDiscount(coupon) {
    const amount =
      coupon.type === "percentage"
        ? (subtotal * coupon.value) / 100
        : coupon.value;

    const cappedAmount =
      coupon.type === "percentage"
        ? Math.min(amount, coupon.maxDiscount)
        : amount;

    return Math.round(Math.min(cappedAmount, subtotal));
  }

  function getUnavailableReason(coupon) {
    if (isExpired(coupon)) {
      return "This offer has expired.";
    }

    if (isEmpty) {
      return "Add products to your bag to unlock this offer.";
    }

    if (subtotal < coupon.minOrder) {
      return `Add ${formatPrice(coupon.minOrder - subtotal)} more to unlock.`;
    }

    return "";
  }

  function handleApply(coupon) {
    setError("");
    setNotice("");

    if (isEmpty) {
      setError("Your shopping bag is empty. Add products before applying a coupon.");
      return;
    }

    if (isExpired(coupon)) {
      setError("Sorry, this coupon has expired.");
      return;
    }

    if (subtotal < coupon.minOrder) {
      setError(
        `Add ${formatPrice(coupon.minOrder - subtotal)} more to use ${coupon.code}.`
      );
      return;
    }

    if (appliedCoupon?.code === coupon.code) {
      setNotice(`${coupon.code} is already applied to your bag.`);
      return;
    }

    const discount = calculateDiscount(coupon);

    // Applying a new coupon replaces the previous coupon.
    // Only one coupon can be active at a time.
    applyCoupon({
      ...coupon,
      discount,
    });

    navigate("/bag");
  }

  function handleManualApply(event) {
    event.preventDefault();

    const enteredCode = couponCode.trim().toUpperCase();

    setError("");
    setNotice("");

    if (!enteredCode) {
      setError("Please enter a coupon code.");
      return;
    }

    const selectedCoupon = coupons.find(
      (coupon) => coupon.code === enteredCode
    );

    if (!selectedCoupon) {
      setError("Invalid coupon code. Please check the code and try again.");
      return;
    }

    handleApply(selectedCoupon);
  }

  function handleRemoveCoupon() {
    removeCoupon();
    setError("");
    setNotice("Your coupon has been removed. You can choose another offer.");
  }

  async function handleCopy(code) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);

      window.setTimeout(() => {
        setCopiedCode((current) => current === code ? "" : current);
      }, 1800);
    } catch {
      setError("Unable to copy the code. Please select and copy it manually.");
    }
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
    (coupon) => Boolean(getUnavailableReason(coupon))
  );

  const bestOffer = availableCoupons.reduce(
    (best, coupon) => {
      if (!best || calculateDiscount(coupon) > calculateDiscount(best)) {
        return coupon;
      }
      return best;
    },
    null
  );

  function renderCouponCard(coupon, unavailable = false) {
    const isApplied = appliedCoupon?.code === coupon.code;
    const isBest = bestOffer?.code === coupon.code;
    const discountLabel =
      coupon.type === "percentage"
        ? `${coupon.value}% OFF`
        : `${formatPrice(coupon.value)} OFF`;

    return (
      <article
        className={`coupon-card ${unavailable ? "coupon-card-unavailable" : ""} ${isApplied ? "coupon-card-applied" : ""}`}
        key={coupon.code}
      >
        <div className="coupon-card-top">
          <span className="coupon-card-tag">{coupon.tag}</span>

          {isBest && !unavailable && (
            <span className="coupon-best-tag">✦ BEST OFFER</span>
          )}
        </div>

        <div className="coupon-card-offer">
          <span className="coupon-offer-value">{discountLabel}</span>
          <span className="coupon-offer-caption">ON YOUR ORDER</span>
        </div>

        <h3>{coupon.title}</h3>

        <p className="coupon-description">{coupon.description}</p>

        <div className="coupon-code-area">
          <div className="coupon-code">
            <span>COUPON CODE</span>
            <strong>{coupon.code}</strong>
          </div>

          <button
            type="button"
            className="coupon-copy-button"
            onClick={() => handleCopy(coupon.code)}
            aria-label={`Copy ${coupon.code} coupon code`}
          >
            {copiedCode === coupon.code ? "COPIED ✓" : "COPY"}
          </button>
        </div>

        {unavailable ? (
          <div className="coupon-locked-reason">
            <span aria-hidden="true">⌑</span>
            {getUnavailableReason(coupon)}
          </div>
        ) : (
          <button
            type="button"
            className={`coupon-apply-button ${isApplied ? "coupon-applied-button" : ""}`}
            onClick={() => handleApply(coupon)}
            disabled={isApplied}
          >
            {isApplied ? "✓ CURRENTLY APPLIED" : "APPLY OFFER"}
          </button>
        )}

        <details className="coupon-details">
          <summary>Offer details & terms</summary>

          <div className="coupon-details-content">
            <p>
              Minimum order value: <strong>{formatPrice(coupon.minOrder)}</strong>
            </p>

            <p>
              Expiry date: <strong>{formatExpiry(coupon.expiry)}</strong>
            </p>

            {coupon.type === "percentage" && (
              <p>
                Maximum discount: <strong>{formatPrice(coupon.maxDiscount)}</strong>
              </p>
            )}

            <p>Only one coupon can be used per order.</p>
          </div>
        </details>
      </article>
    );
  }

  return (
    <div className="coupons-page">
      {/* Announcement */}
      <div className="coupons-announcement">
        A LITTLE EXTRA LOVE FOR YOUR WARDROBE · EXCLUSIVE VÉLORA OFFERS
      </div>

      {/* Header */}
      <header className="coupons-header">
        <button
          type="button"
          className="coupons-back"
          onClick={() => navigate("/bag")}
        >
          ← <span>Back to Bag</span>
        </button>

        <button
          type="button"
          className="coupons-logo"
          onClick={() => navigate("/")}
          aria-label="Go to VÉLORA home"
        >
          VÉLORA<span>.</span>
        </button>

        <span className="coupons-header-label">OFFERS & PRIVILEGES</span>
      </header>

      <main className="coupons-container">
        {/* Hero */}
        <section className="coupons-hero">
          <div className="coupons-hero-content">
            <span className="coupons-eyebrow">A LITTLE SOMETHING FOR YOU</span>

            <h1>
              Good things
              <br />
              <em>come with savings.</em>
            </h1>

            <p>
              Discover thoughtfully curated offers and make
              every favourite find a little more special.
            </p>
          </div>

          <div className="coupons-hero-decoration" aria-hidden="true">
            <span>V</span>
            <small>VÉLORA PRIVILEGES</small>
          </div>
        </section>

        {/* Bag value */}
        <section className="coupon-order-value">
          <div className="coupon-order-icon">✦</div>

          <div className="coupon-order-details">
            <span>YOUR CURRENT BAG VALUE</span>
            <strong>{formatPrice(subtotal)}</strong>
            <small>
              {isEmpty
                ? "Add your favourite pieces to unlock exclusive offers."
                : "Choose an offer below to save on your order."}
            </small>
          </div>

          <button
            type="button"
            className="coupon-view-bag"
            onClick={() => navigate("/bag")}
          >
            VIEW BAG <span>→</span>
          </button>
        </section>

        {/* Empty bag notice */}
        {isEmpty && (
          <section className="coupon-empty-notice">
            <strong>Your bag is waiting for something beautiful.</strong>
            <p>Add products to see which offers you can unlock.</p>
            <button type="button" onClick={() => navigate("/")}>
              EXPLORE COLLECTION →
            </button>
          </section>
        )}

        {/* Applied coupon */}
        {appliedCoupon && (
          <section className="applied-coupon">
            <div className="applied-coupon-icon">✓</div>

            <div className="applied-coupon-info">
              <span className="applied-label">CURRENTLY APPLIED</span>
              <h2>{appliedCoupon.code}</h2>
              <p>
                You're saving{" "}
                <strong>{formatPrice(appliedCoupon.discount)}</strong> on this order.
              </p>
            </div>

            <button
              type="button"
              className="applied-remove-button"
              onClick={handleRemoveCoupon}
            >
              REMOVE
            </button>
          </section>
        )}

        {/* Manual coupon */}
        <section className="manual-coupon">
          <div className="manual-coupon-heading">
            <span className="coupons-eyebrow">HAVE A SECRET CODE?</span>
            <h2>Make it count.</h2>
            <p>Enter your coupon code below to unlock your savings.</p>
          </div>

          <form className="coupon-input-row" onSubmit={handleManualApply}>
            <label className="coupon-input-wrap">
              <span className="sr-only">Enter coupon code</span>
              <input
                type="text"
                value={couponCode}
                onChange={(event) => {
                  setCouponCode(event.target.value.toUpperCase());
                  setError("");
                  setNotice("");
                }}
                placeholder="ENTER COUPON CODE"
                autoComplete="off"
                spellCheck="false"
                aria-label="Enter coupon code"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "coupon-error" : undefined}
              />
            </label>

            <button type="submit" className="coupon-manual-apply">
              APPLY CODE <span>→</span>
            </button>
          </form>

          {error && (
            <p className="coupon-error" id="coupon-error" role="alert">
              <span>!</span> {error}
            </p>
          )}

          {notice && (
            <p className="coupon-notice" role="status">
              ✓ {notice}
            </p>
          )}
        </section>

        {/* Available offers */}
        <section className="coupon-section">
          <div className="coupon-section-heading">
            <div>
              <span className="coupons-eyebrow">READY WHEN YOU ARE</span>
              <h2>Available Offers</h2>
              <p>Offers you can apply to your current bag.</p>
            </div>

            <span className="coupon-count">
              {availableCoupons.length} AVAILABLE
            </span>
          </div>

          {availableCoupons.length > 0 ? (
            <div className="coupon-grid">
              {availableCoupons.map((coupon) =>
                renderCouponCard(coupon)
              )}
            </div>
          ) : (
            <div className="no-coupons">
              <span>✦</span>
              <h3>No offers unlocked just yet.</h3>
              <p>
                Add more products to your bag to discover available savings.
              </p>
              <button type="button" onClick={() => navigate("/")}>
                EXPLORE COLLECTION
              </button>
            </div>
          )}
        </section>

        {/* Unavailable offers */}
        <section className="coupon-section unavailable-section">
          <div className="coupon-section-heading">
            <div>
              <span className="coupons-eyebrow">A LITTLE MORE TO UNLOCK</span>
              <h2>More to Discover</h2>
              <p>
                These offers will be available when your order meets their
                requirements.
              </p>
            </div>

            <span className="coupon-count">
              {unavailableCoupons.length} LOCKED
            </span>
          </div>

          {unavailableCoupons.length > 0 ? (
            <div className="coupon-grid">
              {unavailableCoupons.map((coupon) =>
                renderCouponCard(coupon, true)
              )}
            </div>
          ) : (
            <div className="all-coupons-unlocked">
              ✦ Wonderful! All current offers are unlocked.
            </div>
          )}
        </section>

        {/* Footer note */}
        <section className="coupon-bottom-note">
          <span>✦</span>
          <p>
            A gentle reminder: only one coupon can be applied per order.
            Offers cannot be combined.
          </p>
        </section>
      </main>

      <footer className="coupons-footer">
        <span>VÉLORA.</span>
        <p>Made with ♥ by Bhumika</p>
        <small>STYLE THAT SPEAKS.</small>
      </footer>
    </div>
  );
}

export default Coupons;
