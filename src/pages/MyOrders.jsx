
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Package,
  ShoppingBag,
  ShieldCheck,
  Truck,
  CalendarDays,
  MapPin,
  CreditCard,
  Heart,
} from "lucide-react";
import "../styles/orders.css";

function MyOrders() {
  const navigate = useNavigate();
  const [expandedOrder, setExpandedOrder] = useState(null);

  let orders = [];

  try {
    const savedOrders = JSON.parse(
      localStorage.getItem("veloraOrders") || "[]"
    );

    orders = Array.isArray(savedOrders) ? savedOrders : [];
  } catch {
    orders = [];
  }

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=250&q=85`;
  };

  const toggleOrder = (orderId) => {
    setExpandedOrder((current) =>
      current === orderId ? null : orderId
    );
  };

  const getStatusClass = (status) => {
    const normalized = String(status || "Confirmed").toLowerCase();

    if (normalized.includes("deliver")) return "delivered";
    if (normalized.includes("cancel")) return "cancelled";
    if (normalized.includes("process")) return "processing";
    if (normalized.includes("ship")) return "shipped";

    return "confirmed";
  };

  return (
    <div className="orders-page">
      <div className="orders-announcement">
        THOUGHTFULLY CHOSEN · BEAUTIFULLY DELIVERED
      </div>

      <header className="orders-header">
        <button
          className="orders-back"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>

        <button
          className="orders-logo"
          onClick={() => navigate("/")}
        >
          VÉLORA<span>.</span>
        </button>

        <span className="orders-header-label">MY ACCOUNT</span>
      </header>

      <main className="orders-container">
        <section className="orders-heading">
          <p className="orders-eyebrow">YOUR VÉLORA JOURNEY</p>

          <h1>My <em>Orders</em></h1>

          <p className="orders-heading-description">
            Every purchase, every little detail, thoughtfully
            organized in one place.
          </p>

          <div className="orders-heading-line" />
        </section>

        <section className="orders-summary">
          <div className="orders-summary-icon">
            <Package size={22} />
          </div>

          <div className="orders-summary-text">
            <span>YOUR ORDER HISTORY</span>
            <strong>
              {orders.length} {orders.length === 1 ? "Order" : "Orders"}
            </strong>
          </div>

          <div className="orders-summary-note">
            <ShieldCheck size={17} />
            <span>Your purchases are saved here</span>
          </div>
        </section>

        {orders.length === 0 ? (
          <section className="orders-empty">
            <div className="orders-empty-icon">
              <ShoppingBag size={32} strokeWidth={1.3} />
            </div>

            <p className="orders-eyebrow">A NEW CHAPTER AWAITS</p>

            <h2>No Orders <em>Yet</em></h2>

            <p className="orders-empty-description">
              Your shopping journey starts here. Explore our
              collection and discover something you'll love.
            </p>

            <button
              className="orders-primary-button"
              onClick={() => navigate("/dashboard")}
            >
              EXPLORE COLLECTION
              <ArrowRight size={16} />
            </button>
          </section>
        ) : (
          <section className="orders-list-section">
            <div className="orders-list-heading">
              <div>
                <p className="orders-eyebrow">YOUR PURCHASES</p>
                <h2>Order History</h2>
              </div>

              <span>{orders.length} TOTAL</span>
            </div>

            <div className="orders-list">
              {orders.map((order, index) => {
                const orderId = order.orderId || `ORDER-${index + 1}`;
                const isExpanded = expandedOrder === orderId;
                const status = order.orderStatus || "Confirmed";
                const items = Array.isArray(order.items)
                  ? order.items
                  : [];

                return (
                  <article className="order-card" key={orderId}>
                    <div className="order-card-top">
                      <div className="order-number-group">
                        <span className="order-label">
                          ORDER NUMBER
                        </span>

                        <strong className="order-number">
                          {orderId}
                        </strong>
                      </div>

                      <span
                        className={`order-status ${getStatusClass(status)}`}
                      >
                        <span className="order-status-dot" />
                        {status}
                      </span>
                    </div>

                    <div className="order-meta">
                      <div className="order-meta-item">
                        <CalendarDays size={15} />
                        <div>
                          <span>ORDER DATE</span>
                          <strong>{formatDate(order.orderDate)}</strong>
                        </div>
                      </div>

                      <div className="order-meta-item">
                        <ShoppingBag size={15} />
                        <div>
                          <span>ITEMS</span>
                          <strong>
                            {order.totalQuantity ??
                              items.reduce(
                                (sum, item) =>
                                  sum + Number(item.quantity || 0),
                                0
                              )}{" "}
                            Items
                          </strong>
                        </div>
                      </div>

                      <div className="order-meta-item">
                        <CreditCard size={15} />
                        <div>
                          <span>PAYMENT</span>
                          <strong>
                            {order.paymentMethodLabel ||
                              order.paymentMethod ||
                              "Not specified"}
                          </strong>
                        </div>
                      </div>

                      <div className="order-meta-item">
                        <span className="order-rupee-icon">₹</span>
                        <div>
                          <span>TOTAL AMOUNT</span>
                          <strong className="order-amount">
                            {formatPrice(order.total)}
                          </strong>
                        </div>
                      </div>
                    </div>

                    <div className="order-card-bottom">
                      <span>
                        {items.length} different{" "}
                        {items.length === 1 ? "product" : "products"}
                      </span>

                      <button
                        className="order-details-toggle"
                        onClick={() => toggleOrder(orderId)}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? "HIDE DETAILS" : "VIEW DETAILS"}

                        {isExpanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="order-details">
                        <div className="order-details-heading">
                          <h3>Purchased Products</h3>
                          <span>{items.length} ITEMS</span>
                        </div>

                        {items.length === 0 ? (
                          <p className="order-no-items">
                            Product details are unavailable for this order.
                          </p>
                        ) : (
                          <div className="order-products">
                            {items.map((item, itemIndex) => (
                              <div
                                className="order-product"
                                key={`${item.id || item.name}-${item.size || "NA"}-${itemIndex}`}
                              >
                                <div className="order-product-image">
                                  {getImageUrl(item.image) ? (
                                    <img
                                      src={getImageUrl(item.image)}
                                      alt={item.name || "Purchased product"}
                                    />
                                  ) : (
                                    <ShoppingBag size={24} />
                                  )}
                                </div>

                                <div className="order-product-info">
                                  <strong>
                                    {item.name || "Product"}
                                  </strong>

                                  <span>
                                    Size: {item.size || "Not specified"}
                                  </span>

                                  <span>
                                    Quantity: {item.quantity || 0}
                                  </span>
                                </div>

                                <strong className="order-product-price">
                                  {formatPrice(
                                    Number(item.price || 0) *
                                      Number(item.quantity || 0)
                                  )}
                                </strong>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="order-delivery-details">
                          <div className="order-details-heading">
                            <h3>
                              <MapPin size={16} />
                              Delivery Address
                            </h3>
                          </div>

                          {order.customer ? (
                            <div className="order-address">
                              <strong>
                                {order.customer.fullName ||
                                  "Customer"}
                              </strong>

                              {order.customer.address && (
                                <p>{order.customer.address}</p>
                              )}

                              {order.customer.landmark && (
                                <p>{order.customer.landmark}</p>
                              )}

                              {(order.customer.city ||
                                order.customer.state ||
                                order.customer.pincode) && (
                                <p>
                                  {[
                                    order.customer.city,
                                    order.customer.state,
                                  ]
                                    .filter(Boolean)
                                    .join(", ")}
                                  {order.customer.pincode
                                    ? ` - ${order.customer.pincode}`
                                    : ""}
                                </p>
                              )}

                              {order.customer.phone && (
                                <p>
                                  Mobile: {order.customer.phone}
                                </p>
                              )}
                            </div>
                          ) : (
                            <p className="order-no-items">
                              Delivery address unavailable.
                            </p>
                          )}
                        </div>

                        <div className="order-payment-status">
                          <div>
                            <span>PAYMENT STATUS</span>
                            <strong>
                              {order.paymentStatus || "Not specified"}
                            </strong>
                          </div>

                          <div>
                            <span>ORDER TOTAL</span>
                            <strong>{formatPrice(order.total)}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        <button
          className="orders-continue-button"
          onClick={() => navigate("/dashboard")}
        >
          CONTINUE SHOPPING
          <ArrowRight size={16} />
        </button>

        <div className="orders-trust-note">
          <Truck size={17} />
          <span>Thank you for choosing VÉLORA.</span>
          <Heart size={15} />
        </div>
      </main>

      <footer className="orders-footer">
        <span>VÉLORA.</span>
        <p>© 2026 VÉLORA. ALL RIGHTS RESERVED.</p>
        <span>MADE WITH ♡</span>
      </footer>
    </div>
  );
}

export default MyOrders;
