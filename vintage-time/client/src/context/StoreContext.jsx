import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const StoreContext = createContext();

export const API_URL = "http://localhost:5000/api";

export const StoreProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("vt_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("vt_cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("vt_cart", JSON.stringify(cart));
  }, [cart]);

  const loginUser = (userData) => {
    setUser(userData);
    localStorage.setItem("vt_user", JSON.stringify(userData));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("vt_user");
  };

  const addToCart = (watch) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === watch._id);
      if (existing) {
        return prev.map((item) =>
          item._id === watch._id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...watch, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setCart([]);

  const authAxios = axios.create({
    baseURL: API_URL,
    headers: user ? { Authorization: `Bearer ${user.token}` } : {}
  });

  return (
    <StoreContext.Provider
      value={{
        user,
        loginUser,
        logoutUser,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        authAxios
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
