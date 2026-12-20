
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/checkout.css";

const emptyAddress = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
};

const banks = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank",
  "Bank of Baroda",
  "Canara Bank",
  "Union Bank of India",
  "IndusInd Bank",
  "IDFC FIRST Bank",
  "Yes Bank",
  "Other Bank",
];

const demoCards = [
  "4242424242424242",
  "5555555555554444",
  "6073840000000000",
];

function readSavedAddress() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("veloraSavedAddress") || "null"
    );

    if (saved) return saved;

    const lastOrder = JSON.parse(
      localStorage.getItem("veloraLastOrder") || "null"
    );

    return lastOrder?.customer || null;
  } catch {
    return null;
  }
}

function detectCardBrand(number) {
  if (number.startsWith("4")) return "Visa";

  const firstTwo = Number(number.slice(0, 2));
  const firstFour = Number(number.slice(0, 4));

  if (
    (firstTwo >= 51 && firstTwo <= 55) ||
    (firstFour >= 2221 && firstFour <= 2720)
  ) {
    return "Mastercard";
  }

  if (
    number.startsWith("60") ||
    number.startsWith("65") ||
    number.startsWith("81") ||
    number.startsWith("82") ||
    number.startsWith("508")
  ) {
    return "RuPay";
  }

  return "";
}

function isValidExpiry(value) {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) return false;

  const [month, year] = value.split("/").map(Number);
  const expiryYear = 2000 + year;
  const now = new Date();

  return (
    expiryYear > now.getFullYear() ||
    (expiryYear === now.getFullYear() &&
      month >= now.getMonth() + 1)
  );
}

function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    totalQuantity,
    totalMRP,
    productSavings,
    subtotal,
    delivery,
    discount,
    appliedCoupon,
    total,
    clearCart,
  } = useCart();

  const savedAddress = readSavedAddress();

  const [addressMode, setAddressMode] = useState(
    savedAddress ? "saved" : "new"
  );

  const [form, setForm] = useState(
    savedAddress ? { ...emptyAddress, ...savedAddress } : emptyAddress
  );

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiMode, setUpiMode] = useState("app");
  const [upiApp, setUpiApp] = useState("Google Pay");
  const [upiId, setUpiId] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const [selectedBank, setSelectedBank] = useState("");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);

    setForm((prev) => ({
      ...prev,
      phone: value,
    }));
  };

  const handlePincodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);

    setForm((prev) => ({
      ...prev,
      pincode: value,
    }));
  };

  const chooseAddress = (mode) => {
    setError("");

    if (mode === "saved" && savedAddress) {
      setForm({ ...emptyAddress, ...savedAddress });
    } else if (mode === "new") {
      setForm(emptyAddress);
    }

    setAddressMode(mode);
  };

  const addressValid =
    form.fullName.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    /^[6-9]\d{9}$/.test(form.phone) &&
    form.address.trim().length >= 5 &&
    form.city.trim().length > 0 &&
    form.state.trim().length > 0 &&
    /^\d{6}$/.test(form.pincode);

  const validUpiId = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z0-9.-]{2,64}$/.test(
    upiId.trim()
  );

  const cleanCardNumber = cardNumber.replace(/\s/g, "");
  const cardBrand = detectCardBrand(cleanCardNumber);

  const validCard =
    demoCards.includes(cleanCardNumber) &&
    Boolean(cardBrand) &&
    isValidExpiry(cardExpiry) &&
    cardCvv === "123" &&
    cardName.trim().toUpperCase() === "TEST USER";

  const validPayment =
    paymentMethod === "upi"
      ? upiMode === "app"
        ? Boolean(upiApp)
        : validUpiId
      : paymentMethod === "card"
        ? validCard
        : paymentMethod === "netbanking"
          ? Boolean(selectedBank)
          : paymentMethod === "cod"
            ? total < 5000
            : false;

  const canPay =
    cartItems.length > 0 &&
    addressValid &&
    validPayment &&
    !isProcessing;

  const selectPayment = (method) => {
    setPaymentMethod(method);
    setError("");
  };

  const handleCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);

    setCardNumber(digits.replace(/(\d{4})(?=\d)/g, "$1 "));
  };

  const handleExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);

    if (digits.length >= 3) {
      setCardExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setCardExpiry(digits);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isProcessing) return;

    if (cartItems.length === 0) {
      setError("Your shopping bag is empty.");
      return;
    }

    if (!addressValid) {
      setError("Please complete all delivery address details correctly.");
      return;
    }

    if (!validPayment) {
      setError("Please complete the selected payment method correctly.");
      return;
    }

    if (paymentMethod === "cod" && total >= 5000) {
      setError("Cash on Delivery is available only for orders below ₹5,000.");
      return;
    }

    setError("");
    setIsProcessing(true);

    // Mock processing only. No payment gateway is contacted.
    window.setTimeout(() => {
      const paymentLabels = {
        upi:
          upiMode === "app"
            ? `${upiApp} (Mock Payment)`
            : `UPI ID: ${upiId.trim()} (Mock Payment)`,
        card: `${cardBrand} (Mock Card Payment)`,
        netbanking: `${selectedBank} (Mock Net Banking)`,
        cod: "Cash on Delivery",
      };

      const order = {
        orderId: `VEL${Date.now()}`,
        orderDate: new Date().toISOString(),

        customer: { ...form },

        items: cartItems.map((item) => ({ ...item })),

        totalQuantity,
        totalMRP,
        productSavings,
        subtotal,
        delivery,
        discount,
        couponCode: appliedCoupon?.code || null,
        total,

        paymentMethod,
        paymentMethodLabel: paymentLabels[paymentMethod],
        paymentStatus:
          paymentMethod === "cod"
            ? "Pay on Delivery"
            : "Mock Payment Successful",

        orderStatus: "Confirmed",
        estimatedDelivery: new Date(
          Date.now() + 5 * 24 * 60 * 60 * 1000
        ).toISOString(),
      };

      try {
        // Save delivery address for the next checkout.
        localStorage.setItem(
          "veloraSavedAddress",
          JSON.stringify(form)
        );

        // Save latest order.
        localStorage.setItem(
          "veloraLastOrder",
          JSON.stringify(order)
        );

        // Save complete order history.
        let existingOrders = [];

        try {
          const parsed = JSON.parse(
            localStorage.getItem("veloraOrders") || "[]"
          );

          existingOrders = Array.isArray(parsed) ? parsed : [];
        } catch {
          existingOrders = [];
        }

        existingOrders.unshift(order);

        localStorage.setItem(
          "veloraOrders",
          JSON.stringify(existingOrders)
        );

        // Remove card information from component state.
        setCardNumber("");
        setCardExpiry("");
        setCardCvv("");
        setCardName("");

        clearCart();

        navigate("/success", {
          state: { order },
        });
      } catch (saveError) {
        console.error("Order saving error:", saveError);
        setError("Unable to save your order. Please try again.");
        setIsProcessing(false);
      }
    }, 1200);
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <header className="checkout-header">
          <button onClick={() => navigate("/bag")}>
            ← Back to Bag
          </button>
          <h1>VÉLORA</h1>
          <span>SECURE CHECKOUT</span>
        </header>

        <main className="checkout-empty">
          <h2>Your shopping bag is empty.</h2>
          <p>Add something beautiful before checking out.</p>
          <button
            className="place-order-button"
            onClick={() => navigate("/dashboard")}
          >
            EXPLORE COLLECTION
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <header className="checkout-header">
        <button
          type="button"
          onClick={() => navigate("/bag")}
        >
          ← Back to Bag
        </button>

        <h1>VÉLORA</h1>

        <span>SECURE CHECKOUT</span>
      </header>

      <main className="checkout-container">
        <div className="checkout-heading">
          <p>THE FINAL TOUCH</p>
          <h2>Checkout & Payment</h2>
          <span>
            A thoughtful shopping experience, from our collection to your door.
          </span>
        </div>

        <form
          className="checkout-layout"
          onSubmit={handleSubmit}
        >
          <div className="checkout-main">

            {/* DELIVERY ADDRESS */}
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span>01</span>
                <div>
                  <h3>Delivery Address</h3>
                  <p>Where should we deliver your VÉLORA order?</p>
                </div>
              </div>

              {savedAddress && (
                <div className="saved-address-card">
                  <div className="saved-address-top">
                    <strong>YOUR SAVED ADDRESS</strong>
                    <span>PREVIOUSLY USED</span>
                  </div>

                  <p>{savedAddress.fullName}</p>
                  <p>{savedAddress.address}</p>
                  {savedAddress.landmark && <p>{savedAddress.landmark}</p>}
                  <p>
                    {savedAddress.city}, {savedAddress.state} -{" "}
                    {savedAddress.pincode}
                  </p>
                  <p>{savedAddress.phone}</p>

                  <div className="saved-address-actions">
                    <button
                      type="button"
                      onClick={() => chooseAddress("saved")}
                    >
                      USE SAVED ADDRESS
                    </button>

                    <button
                      type="button"
                      onClick={() => chooseAddress("new")}
                    >
                      + ADD NEW ADDRESS
                    </button>
                  </div>
                </div>
              )}

              <div className="checkout-fields">
                <div className="checkout-field">
                  <label>Full Name *</label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handlePhoneChange}
                    placeholder="10-digit mobile number"
                    maxLength="10"
                    inputMode="numeric"
                    required
                  />
                </div>

                <div className="checkout-field full-width">
                  <label>Street Address *</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House number, building, street and area"
                    rows="3"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Landmark</label>
                  <input
                    name="landmark"
                    value={form.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark"
                  />
                </div>

                <div className="checkout-field">
                  <label>City *</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>State *</label>
                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>PIN Code *</label>
                  <input
                    name="pincode"
                    value={form.pincode}
                    onChange={handlePincodeChange}
                    placeholder="6-digit PIN code"
                    maxLength="6"
                    inputMode="numeric"
                    required
                  />
                </div>
              </div>
            </section>

            {/* PAYMENT */}
            <section className="checkout-section payment-section">
              <div className="checkout-section-heading">
                <span>02</span>
                <div>
                  <h3>Choose Payment Method</h3>
                  <p>All payment methods below are simulated for this demo.</p>
                </div>
              </div>

              <div className="payment-method-tabs">
                <button
                  type="button"
                  className={paymentMethod === "upi" ? "active" : ""}
                  onClick={() => selectPayment("upi")}
                >
                  <span>↗</span>
                  UPI
                </button>

                <button
                  type="button"
                  className={paymentMethod === "card" ? "active" : ""}
                  onClick={() => selectPayment("card")}
                >
                  <span>▤</span>
                  Card
                </button>

                <button
                  type="button"
                  className={paymentMethod === "netbanking" ? "active" : ""}
                  onClick={() => selectPayment("netbanking")}
                >
                  <span>⌂</span>
                  Net Banking
                </button>

                <button
                  type="button"
                  className={paymentMethod === "cod" ? "active" : ""}
                  onClick={() => selectPayment("cod")}
                  disabled={total >= 5000}
                  title={
                    total >= 5000
                      ? "Available only below ₹5,000"
                      : "Cash on Delivery"
                  }
                >
                  <span>₹</span>
                  Cash on Delivery
                </button>
              </div>

              {/* UPI */}
              {paymentMethod === "upi" && (
                <div className="payment-panel">
                  <h4>Pay using UPI</h4>
                  <p className="payment-description">
                    Select your preferred app or enter a UPI ID.
                  </p>

                  <div className="upi-app-options">
                    {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                      <button
                        type="button"
                        key={app}
                        className={
                          upiMode === "app" && upiApp === app
                            ? "upi-app active"
                            : "upi-app"
                        }
                        onClick={() => {
                          setUpiMode("app");
                          setUpiApp(app);
                        }}
                      >
                        <span>
                          {app === "Google Pay"
                            ? "G"
                            : app === "PhonePe"
                              ? "P"
                              : "₹"}
                        </span>
                        {app}
                      </button>
                    ))}
                  </div>

                  <div className="payment-or">OR</div>

                  <button
                    type="button"
                    className={
                      upiMode === "id"
                        ? "upi-id-toggle active"
                        : "upi-id-toggle"
                    }
                    onClick={() => setUpiMode("id")}
                  >
                    Enter UPI ID instead
                  </button>

                  {upiMode === "id" && (
                    <div className="checkout-field upi-input-field">
                      <label>UPI ID</label>
                      <input
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@bank"
                        autoComplete="off"
                      />

                      <small
                        className={
                          upiId.length === 0
                            ? ""
                            : validUpiId
                              ? "field-valid"
                              : "field-invalid"
                        }
                      >
                        {upiId.length === 0
                          ? "Example: name@okaxis"
                          : validUpiId
                            ? "UPI ID format looks valid"
                            : "Enter a valid UPI ID, for example name@okaxis"}
                      </small>
                    </div>
                  )}
                </div>
              )}

              {/* CARD */}
              {paymentMethod === "card" && (
                <div className="payment-panel">
                  <h4>Card Details</h4>

                  <div className="demo-warning">
                    <strong>DEMO CARD ONLY</strong>
                    <p>
                      Never enter a real card. Use only these test numbers:
                    </p>
                    <p>Visa: 4242 4242 4242 4242</p>
                    <p>Mastercard: 5555 5555 5555 4444</p>
                    <p>RuPay: 6073 8400 0000 0000</p>
                    <p>Expiry: 12/30 · CVV: 123 · Name: TEST USER</p>
                    <p>Card data is never saved or sent anywhere.</p>
                  </div>

                  <div className="checkout-fields">
                    <div className="checkout-field full-width">
                      <label>Card Number *</label>
                      <div className="card-number-wrap">
                        <input
                          value={cardNumber}
                          onChange={(e) => handleCardNumber(e.target.value)}
                          placeholder="0000 0000 0000 0000"
                          inputMode="numeric"
                          autoComplete="off"
                          maxLength="19"
                        />
                        {cardBrand && (
                          <span className="card-brand">{cardBrand}</span>
                        )}
                      </div>
                    </div>

                    <div className="checkout-field">
                      <label>Expiry Date *</label>
                      <input
                        value={cardExpiry}
                        onChange={(e) => handleExpiry(e.target.value)}
                        placeholder="MM/YY"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength="5"
                      />
                    </div>

                    <div className="checkout-field">
                      <label>CVV *</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) =>
                          setCardCvv(
                            e.target.value.replace(/\D/g, "").slice(0, 3)
                          )
                        }
                        placeholder="123"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength="3"
                      />
                    </div>

                    <div className="checkout-field full-width">
                      <label>Name on Card *</label>
                      <input
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="TEST USER"
                        autoComplete="off"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* NET BANKING */}
              {paymentMethod === "netbanking" && (
                <div className="payment-panel">
                  <h4>Net Banking</h4>
                  <p className="payment-description">
                    Choose your bank to continue with mock payment.
                  </p>

                  <div className="popular-banks">
                    {[
                      "State Bank of India",
                      "HDFC Bank",
                      "ICICI Bank",
                      "Axis Bank",
                    ].map((bank) => (
                      <button
                        type="button"
                        key={bank}
                        className={
                          selectedBank === bank ? "bank-chip active" : "bank-chip"
                        }
                        onClick={() => setSelectedBank(bank)}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>

                  <div className="checkout-field bank-select-field">
                    <label>All Banks</label>
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                    >
                      <option value="">Select your bank</option>
                      {banks.map((bank) => (
                        <option value={bank} key={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* COD */}
              {paymentMethod === "cod" && (
                <div className="payment-panel cod-panel">
                  {total < 5000 ? (
                    <>
                      <div className="cod-icon">₹</div>
                      <div>
                        <h4>Cash on Delivery</h4>
                        <p>
                          Pay {formatPrice(total)} when your order arrives.
                          No online payment is required now.
                        </p>
                      </div>
                    </>
                  ) : (
                    <p>
                      Cash on Delivery is available only for orders below ₹5,000.
                    </p>
                  )}
                </div>
              )}
            </section>

            {error && (
              <div className="checkout-error" role="alert">
                {error}
              </div>
            )}

            <div className="checkout-security-note">
              <span>♧</span>
              <p>
                Secure demo checkout. No real payment is collected or processed.
              </p>
            </div>

            <button
              type="submit"
              className="place-order-button"
              disabled={!canPay}
            >
              {isProcessing
                ? "PROCESSING YOUR ORDER..."
                : `PAY ${formatPrice(total)}`}
            </button>

            <p className="checkout-terms">
              This is a demonstration checkout. No actual money will be charged.
            </p>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="checkout-summary">
            <div className="checkout-summary-title">
              <h3>Your Order</h3>
              <span>{totalQuantity} items</span>
            </div>

            <div className="checkout-products">
              {cartItems.map((item) => (
                <div
                  className="checkout-product"
                  key={`${item.id}-${item.size}`}
                >
                  <img
                    src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=150&q=80`}
                    alt={item.name}
                  />

                  <div>
                    <strong>{item.name}</strong>
                    <span>Size: {item.size}</span>
                    <span>Qty: {item.quantity}</span>
                  </div>

                  <strong>
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-price-lines">
              <div>
                <span>MRP Total</span>
                <span>{formatPrice(totalMRP)}</span>
              </div>

              <div>
                <span>Product Savings</span>
                <span className="summary-saving">
                  - {formatPrice(productSavings)}
                </span>
              </div>

              <div>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div>
                  <span>
                    Coupon {appliedCoupon?.code
                      ? `(${appliedCoupon.code})`
                      : ""}
                  </span>
                  <span className="summary-saving">
                    - {formatPrice(discount)}
                  </span>
                </div>
              )}

              <div>
                <span>Delivery</span>
                <span>
                  {delivery === 0 ? "FREE" : formatPrice(delivery)}
                </span>
              </div>
            </div>

            <div className="checkout-grand-total">
              <span>Amount Payable</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <div className="checkout-free-delivery">
              {subtotal > 999
                ? "Your order qualifies for free delivery."
                : `Add ${formatPrice(1000 - subtotal)} more for free delivery.`}
            </div>

            <button
              type="button"
              className="checkout-edit-bag"
              onClick={() => navigate("/bag")}
            >
              EDIT SHOPPING BAG
            </button>

            <div className="checkout-secure-note">
              <span>✓</span>
              <p>Simple. Secure. Thoughtfully yours.</p>
            </div>
          </aside>
        </form>
      </main>

      <footer className="checkout-footer">
        © 2026 VÉLORA. ALL RIGHTS RESERVED.
      </footer>
    </div>
  );
}

export default Checkout;
