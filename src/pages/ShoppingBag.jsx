
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag as BagIcon,
  Trash2,
  Tag,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
  Heart,
  PackageCheck,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import "../styles/shopping.css";

function ShoppingBag() {
  const navigate = useNavigate();

  const {
    cartItems,
    totalQuantity,
    totalMRP,
    subtotal,
    productSavings,
    updateQuantity,
    removeFromCart,
    delivery,
    discount,
    total,
    appliedCoupon,
  } = useCart();

  const [removing, setRemoving] = useState(null);

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const getImageUrl = (image) => {
    if (!image) return "";

    return image.startsWith("http")
      ? image
      : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=500&q=85`;
  };

  const handleRemove = (item) => {
    const itemKey = `${item.id}-${item.size}`;

    if (removing) return;

    setRemoving(itemKey);

    setTimeout(() => {
      removeFromCart(item.id, item.size);
      setRemoving(null);
    }, 250);
  };

  const handleQuantityChange = (item, quantity) => {
    if (quantity < 1) return;

    updateQuantity(item.id, item.size, quantity);
  };

  const freeDeliveryRemaining = Math.max(0, 1000 - subtotal);
  const freeDeliveryReached = subtotal >= 1000;

  return (
    <main className="shopping-page">

      {/* Announcement */}
      <div className="shopping-announcement">
        <Truck size={14} />
        FREE DELIVERY ON ORDERS ABOVE ₹999
      </div>

      {/* Header */}
      <header className="shopping-header">
        <Link to="/dashboard" className="shopping-back">
          <ArrowLeft size={17} />
          <span>CONTINUE SHOPPING</span>
        </Link>

        <Link to="/" className="shopping-logo">
          VÉLORA<span>.</span>
        </Link>

        <div className="shopping-header-right">
          <BagIcon size={19} />
          <span>YOUR BAG</span>
        </div>
      </header>

      <div className="shopping-container">

        {/* Breadcrumb */}
        <div className="shopping-breadcrumb">
          <Link to="/dashboard">Home</Link>
          <span>/</span>
          <strong>Shopping Bag</strong>
        </div>

        {/* Page heading */}
        <section className="shopping-heading">
          <div>
            <span className="shopping-eyebrow">
              YOUR SELECTED PIECES
            </span>

            <h1>
              Shopping <em>Bag.</em>
            </h1>

            <p>
              Almost yours. Take a moment to review your selection.
            </p>
          </div>

          <div className="shopping-item-count">
            <span>{totalQuantity.toString().padStart(2, "0")}</span>
            <small>ITEMS</small>
          </div>
        </section>

        {/* Empty bag */}
        {cartItems.length === 0 ? (
          <section className="empty-bag">
            <div className="empty-bag-icon">
              <BagIcon size={34} strokeWidth={1.2} />
            </div>

            <span className="shopping-eyebrow">
              A LITTLE SPACE FOR SOMETHING BEAUTIFUL
            </span>

            <h2>Your bag is waiting.</h2>

            <p>
              Your favourite pieces are just a few clicks away.
              Explore the collection and find something you love.
            </p>

            <button
              className="empty-bag-button"
              onClick={() => navigate("/dashboard")}
            >
              EXPLORE COLLECTION
              <ArrowRight size={17} />
            </button>

            <Link to="/dashboard" className="empty-back-link">
              <ArrowLeft size={14} />
              Back to shopping
            </Link>
          </section>
        ) : (
          <div className="shopping-layout">

            {/* LEFT: BAG ITEMS */}
            <section className="bag-items-section">

              <div className="bag-section-heading">
                <div>
                  <h2>Your selection</h2>
                  <p>
                    {totalQuantity} item(s) selected for you
                  </p>
                </div>

                <span className="bag-section-label">
                  VÉLORA EDIT
                </span>
              </div>

              {/* Delivery progress */}
              <div className="delivery-progress">
                <div className="delivery-progress-top">
                  <div className="delivery-progress-icon">
                    <Truck size={18} />
                  </div>

                  <div>
                    {freeDeliveryReached ? (
                      <p>
                        <strong>Wonderful!</strong> You've unlocked free delivery.
                      </p>
                    ) : (
                      <p>
                        Add <strong>{formatPrice(freeDeliveryRemaining)}</strong>{" "}
                        more to unlock free delivery.
                      </p>
                    )}
                  </div>
                </div>

                <div className="delivery-progress-track">
                  <div
                    className="delivery-progress-fill"
                    style={{
                      width: `${Math.min((subtotal / 1000) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Product list */}
              <div className="bag-items">
                {cartItems.map((item) => {
                  const itemKey = `${item.id}-${item.size}`;
                  const isRemoving = removing === itemKey;

                  return (
                    <article
                      className={`bag-item ${
                        isRemoving ? "removing" : ""
                      }`}
                      key={itemKey}
                    >
                      <div className="bag-item-image">
                        <img
                          src={getImageUrl(item.image)}
                          alt={item.name}
                        />

                        {item.tag && (
                          <span className="bag-item-tag">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <div className="bag-item-details">

                        <div className="bag-item-top">
                          <div>
                            <span className="bag-category">
                              {item.category}
                            </span>

                            <h3>{item.name}</h3>

                            {item.color && (
                              <p className="bag-item-meta">
                                Colour: {item.color}
                              </p>
                            )}

                            <p className="bag-item-meta">
                              Size: {item.size || "One Size"}
                            </p>
                          </div>

                          <strong className="bag-item-price">
                            {formatPrice(item.price * item.quantity)}
                          </strong>
                        </div>

                        <div className="bag-item-bottom">
                          <div className="quantity-control">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              disabled={item.quantity <= 1 || !!removing}
                              onClick={() =>
                                handleQuantityChange(
                                  item,
                                  item.quantity - 1
                                )
                              }
                            >
                              <Minus size={13} />
                            </button>

                            <span>{item.quantity}</span>

                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              disabled={!!removing}
                              onClick={() =>
                                handleQuantityChange(
                                  item,
                                  item.quantity + 1
                                )
                              }
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <button
                            className="remove-item"
                            disabled={!!removing}
                            onClick={() => handleRemove(item)}
                          >
                            <Trash2 size={14} />
                            REMOVE
                          </button>
                        </div>

                        <p className="bag-unit-price">
                          {formatPrice(item.price)} per item
                        </p>

                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Shopping reassurance */}
              <div className="shopping-assurance">
                <div>
                  <ShieldCheck size={20} />
                  <span>Safe and secure shopping</span>
                </div>

                <div>
                  <PackageCheck size={20} />
                  <span>Carefully selected styles</span>
                </div>

                <div>
                  <Heart size={20} />
                  <span>Made with love</span>
                </div>
              </div>

              <button
                className="continue-shopping-link"
                onClick={() => navigate("/dashboard")}
              >
                <ArrowLeft size={15} />
                CONTINUE EXPLORING
              </button>
            </section>

            {/* RIGHT: ORDER SUMMARY */}
            <aside className="order-summary">

              <div className="summary-heading">
                <span className="shopping-eyebrow">
                  THE FINAL DETAILS
                </span>

                <h2>Order summary</h2>

                <p>Here's how your order adds up.</p>
              </div>

              {/* Coupon */}
              <button
                className={`coupon-card ${
                  appliedCoupon ? "coupon-applied" : ""
                }`}
                onClick={() => navigate("/coupons")}
              >
                <div className="coupon-icon">
                  <Tag size={19} />
                </div>

                <div className="coupon-card-text">
                  <strong>
                    {appliedCoupon ? "Coupon applied" : "Have a coupon?"}
                  </strong>

                  <span>
                    {appliedCoupon
                      ? `${appliedCoupon.code} · View or change`
                      : "Unlock a little extra savings"}
                  </span>
                </div>

                <ArrowRight size={17} />
              </button>

              {/* Price breakdown */}
              <div className="summary-breakdown">
                <div className="summary-line">
                  <span>Subtotal ({totalQuantity} items)</span>
                  <strong>{formatPrice(totalMRP)}</strong>
                </div>

                <div className="summary-line discount-line">
                  <span>Product savings</span>
                  <strong>
                    -{formatPrice(productSavings)}
                  </strong>
                </div>

                <div className="summary-line">
                  <span>Price after discount</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>

                {appliedCoupon && discount > 0 && (
                  <div className="summary-line discount-line">
                    <span>Coupon savings</span>
                    <strong>-{formatPrice(discount)}</strong>
                  </div>
                )}

                <div className="summary-line">
                  <span>Delivery charges</span>

                  <strong className={delivery === 0 ? "free-delivery" : ""}>
                    {delivery === 0 ? "FREE" : formatPrice(delivery)}
                  </strong>
                </div>
              </div>

              {/* Total */}
              <div className="summary-total">
                <div>
                  <span>Amount payable</span>
                  <small>Inclusive of all displayed discounts</small>
                </div>

                <strong>{formatPrice(total)}</strong>
              </div>

              {/* Checkout */}
              <button
                className="checkout-button"
                onClick={() => navigate("/checkout")}
              >
                CONTINUE TO CHECKOUT
                <ArrowRight size={18} />
              </button>

              <div className="secure-note">
                <ShieldCheck size={16} />
                Secure and simple checkout experience
              </div>

              <div className="summary-footer-note">
                <Heart size={15} />
                <span>Thank you for choosing VÉLORA.</span>
              </div>
            </aside>
          </div>
        )}

        {/* Footer */}
        <footer className="shopping-footer">
          <Link to="/" className="shopping-footer-logo">
            VÉLORA<span>.</span>
          </Link>

          <p>MADE WITH ♥ BY BHUMIKA</p>

          <span>© 2026 VÉLORA. ALL RIGHTS RESERVED.</span>
        </footer>
      </div>
    </main>
  );
}

export default ShoppingBag;
