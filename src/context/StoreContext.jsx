import React, { createContext, useContext, useState, useEffect } from "react";
import { products as initialProducts, productCategories } from "../data/products";

const StoreContext = createContext(null);

const PRODUCTS_KEY = "planto_products";
const CATEGORIES_KEY = "planto_categories";
const MESSAGES_KEY = "planto_messages";

const initialCategories = productCategories.filter((c) => c !== "All");

const initialMessages = [
  {
    id: 1,
    name: "Amina Rahman",
    email: "amina@example.com",
    message: "Do you offer care guides for indoor Calathea plants during winter?",
    read: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState(() =>
    loadJSON(PRODUCTS_KEY, initialProducts)
  );
  const [categories, setCategories] = useState(() =>
    loadJSON(CATEGORIES_KEY, initialCategories)
  );
  const [messages, setMessages] = useState(() =>
    loadJSON(MESSAGES_KEY, initialMessages)
  );

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    } catch {
      // Ignore storage errors
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  // Product CRUD
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now(),
      price: Number(productData.price) || 0,
      stock: Number(productData.stock) || 0,
    };
    setProducts((prev) => [newProduct, ...prev]);
    if (
      newProduct.category &&
      !categories.includes(newProduct.category)
    ) {
      setCategories((prev) => [...prev, newProduct.category]);
    }
    return newProduct;
  };

  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...updatedData,
              price:
                updatedData.price !== undefined
                  ? Number(updatedData.price)
                  : item.price,
              stock:
                updatedData.stock !== undefined
                  ? Number(updatedData.stock)
                  : item.stock,
            }
          : item
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  // Category CRUD
  const addCategory = (name) => {
    const trimmed = name.trim();
    if (!trimmed || categories.includes(trimmed)) return false;
    setCategories((prev) => [...prev, trimmed]);
    return true;
  };

  const renameCategory = (oldName, newName) => {
    const trimmed = newName.trim();
    if (!trimmed || (trimmed !== oldName && categories.includes(trimmed))) {
      return false;
    }
    setCategories((prev) => prev.map((c) => (c === oldName ? trimmed : c)));
    setProducts((prev) =>
      prev.map((p) => (p.category === oldName ? { ...p, category: trimmed } : p))
    );
    return true;
  };

  const deleteCategory = (name) => {
    setCategories((prev) => prev.filter((c) => c !== name));
  };

  // Contact Messages
  const addMessage = ({ name, email, message }) => {
    const entry = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      read: false,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [entry, ...prev]);
    return entry;
  };

  const toggleMessageRead = (id) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: !m.read } : m))
    );
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const allCategories = ["All", ...categories];

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        allCategories,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        renameCategory,
        deleteCategory,
        messages,
        addMessage,
        toggleMessageRead,
        deleteMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
