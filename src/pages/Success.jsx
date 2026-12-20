
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/checkout.css";

function Success() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get the order passed from Checkout or saved in localStorage
  let savedOrder = null;

  try {
    savedOrder = JSON.parse(
      localStorage.getItem("veloraLastOrder") || "null"
    );
  } catch {
    savedOrder = null;
  }

  const order = location.state?.order || savedOrder;

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const formatDate = (date) => {
    if (!date) return "To be confirmed";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (!order) {
    return (
      <div className="checkout-page">
        <div className="success-container">
          <div className="success-icon">!</div>
          <h1>No Recent Order Found</h1>
          <p>
            We couldn't find your recent order details.
            Please check your orders page.
          </p>

          <button
            className="success-primary-btn"
            onClick={() => navigate("/orders")}
          >
            View My Orders
          </button>
        </div>
      </div>
    );
  }

  const isCOD =
    order.paymentMethod === "cod" ||
    order.paymentMethod === "cash";

  const paymentLabel =
    order.paymentMethodLabel ||
    (isCOD ? "Cash on Delivery" : order.paymentMethod || "Online Payment");

  return (
    <div className="checkout-page">
      <div className="success-container">

        {/* Success Icon */}
        <div className="success-icon">
          ✓
        </div>

        {/* Confirmation Message */}
        <span className="success-eyebrow">
          VÉLORA ORDER CONFIRMATION
        </span>

        <h1>
          {isCOD
            ? "Your Order Is Placed!"
            : "Thank You for Your Order!"}
        </h1>

        <p className="success-message">
          {isCOD
            ? "Your order has been confirmed. Please pay when your order is delivered."
            : "Your demo payment was successful and your order has been confirmed. Thank you for shopping with VÉLORA!"}
        </p>

        {/* Status */}
        <div className="success-status">
          <span className="success-status-dot"></span>
          {isCOD ? "ORDER CONFIRMED" : "DEMO PAYMENT SUCCESSFUL"}
        </div>

        {/* Order Details */}
        <div className="success-order-card">
          <div className="success-order-heading">
            <div>
              <span className="success-label">ORDER NUMBER</span>
              <h3>{order.orderNumber || order.id || "VELORA-ORDER"}</h3>
            </div>

            <span className="success-confirmed-tag">
              Confirmed
            </span>
          </div>

          <div className="success-details-divider"></div>

          <div className="success-detail-row">
            <span>Customer</span>
            <strong>
              {order.customer?.fullName ||
                order.fullName ||
                "VÉLORA Customer"}
            </strong>
          </div>

          <div className="success-detail-row">
            <span>Payment Method</span>
            <strong>{paymentLabel}</strong>
          </div>

          <div className="success-detail-row">
            <span>Payment Status</span>
            <strong className="success-payment-status">
              {order.paymentStatus ||
                (isCOD ? "Pay on Delivery" : "Mock Payment Successful")}
            </strong>
          </div>

          <div className="success-detail-row">
            <span>{isCOD ? "Amount to Pay" : "Amount Paid"}</span>
            <strong className="success-amount">
              {formatPrice(order.total)}
            </strong>
          </div>

          <div className="success-detail-row">
            <span>Estimated Delivery</span>
            <strong>
              {formatDate(order.estimatedDelivery)}
            </strong>
          </div>
        </div>

        {/* Delivery Message */}
        <div className="success-delivery-note">
          <span className="success-delivery-icon">✦</span>
          <div>
            <strong>
              {isCOD
                ? "Your style is on its way!"
                : "Your VÉLORA order is confirmed!"}
            </strong>
            <p>
              {isCOD
                ? "Keep the payment ready for delivery."
                : "We look forward to making your day a little more stylish."}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="success-actions">
          <button
            className="success-primary-btn"
            onClick={() => navigate("/dashboard")}
          >
            Continue Shopping
          </button>

          <button
            className="success-secondary-btn"
            onClick={() => navigate("/orders")}
          >
            View My Orders
          </button>
        </div>

        <p className="success-footer">
          Thank you for choosing VÉLORA ♡
        </p>

      </div>
    </div>
  );
}

export default Success;
