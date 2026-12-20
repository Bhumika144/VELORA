
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("veloraCart"));
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("veloraCoupon")) || null;
    } catch {
      return null;
    }
  });

  // Persist cart
  useEffect(() => {
    localStorage.setItem("veloraCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Persist applied coupon
  useEffect(() => {
    localStorage.setItem(
      "veloraCoupon",
      JSON.stringify(appliedCoupon)
    );
  }, [appliedCoupon]);

  // Total quantity of products
  const totalQuantity = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  // Total MRP before product discounts
  const totalMRP = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          Number(item.originalPrice ?? item.price) *
            Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  // Total selling price
  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          Number(item.price) * Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  // Savings from product discounts
  const productSavings = Math.max(0, totalMRP - subtotal);

  // Delivery is free only when subtotal is above ₹999
  const delivery =
    subtotal === 0 || subtotal > 999 ? 0 : 49;

  // Coupon discount
  const discount = appliedCoupon
    ? Math.min(
        Math.max(0, Number(appliedCoupon.discount) || 0),
        subtotal
      )
    : 0;

  // Final payable amount
  const total = Math.max(
    0,
    subtotal + delivery - discount
  );

  // Add product to cart
  function addToCart(product, size = "One Size") {
    setCartItems((current) => {
      const existing = current.find(
        (item) => item.id === product.id && item.size === size
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.size === size
            ? {
                ...item,
                quantity: Number(item.quantity || 0) + 1,
              }
            : item
        );
      }

      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          price: Number(product.price),
          originalPrice: Number(
            product.originalPrice ?? product.price
          ),
          image: product.image,
          color: product.color || "",
          size,
          quantity: 1,
        },
      ];
    });
  }

  // Update product quantity
  function updateQuantity(id, size, quantity) {
    const newQuantity = Math.floor(Number(quantity));

    if (!Number.isFinite(newQuantity) || newQuantity < 1) {
      removeFromCart(id, size);
      return;
    }

    setCartItems((current) =>
      current.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  // Remove product from cart
  function removeFromCart(id, size) {
    setCartItems((current) =>
      current.filter(
        (item) => !(item.id === id && item.size === size)
      )
    );
  }

  // Clear cart and coupon
  function clearCart() {
    setCartItems([]);
    setAppliedCoupon(null);
  }

  // Apply coupon
  function applyCoupon(coupon) {
    setAppliedCoupon(coupon);
  }

  // Remove coupon
  function removeCoupon() {
    setAppliedCoupon(null);
  }

  const value = {
    cartItems,
    totalQuantity,
    totalMRP,
    subtotal,
    productSavings,
    delivery,
    discount,
    total,
    appliedCoupon,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
