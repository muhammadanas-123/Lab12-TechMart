import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const sampleProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 85000 },
  { id: 2, name: "Smartphone", category: "Electronics", price: 55000 },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 1800 },
  { id: 4, name: "Jeans", category: "Clothing", price: 3500 },
  { id: 5, name: "Headphones", category: "Accessories", price: 4500 },
  { id: 6, name: "Smart Watch", category: "Accessories", price: 7000 },
];

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("lab12_cart") || "[]");
  });

  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem("lab12_orders") || "[]");
  });

  const saveCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("lab12_cart", JSON.stringify(updatedCart));
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      saveCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      saveCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    saveCart(cart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    saveCart(
      cart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    saveCart([]);
  };

  const placeOrder = () => {
    if (cart.length === 0) return null;

    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleString(),
      items: cart,
      total: cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      status: "Confirmed",
      payment: "Mock Payment",
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("lab12_orders", JSON.stringify(updatedOrders));
    clearCart();

    return newOrder;
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
