import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "planto_users";
const CURRENT_USER_KEY = "planto_current_user";
const ORDERS_KEY = "planto_orders";

const DEFAULT_ADMIN = {
  id: 1,
  name: "Planto Admin",
  email: "admin@planto.com",
  password: "admin123",
  role: "admin",
  addresses: [],
};

const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const loadInitialUsers = () => {
  const existing = loadJSON(USERS_KEY, []);
  const hasAdmin = existing.some((u) => u.email === DEFAULT_ADMIN.email);
  return hasAdmin ? existing : [DEFAULT_ADMIN, ...existing];
};

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(loadInitialUsers);
  const [user, setUser] = useState(() => loadJSON(CURRENT_USER_KEY, null));
  const [orders, setOrders] = useState(() => loadJSON(ORDERS_KEY, []));

  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage errors
    }
  }, [users]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const register = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!name.trim() || !normalizedEmail || !password) {
      return { ok: false, error: "All fields are required." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "user",
      addresses: [],
    };
    setUsers((prev) => [...prev, newUser]);
    setUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    });
    return { ok: true, role: newUser.role };
  };

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email === normalizedEmail && u.password === password
    );
    if (!found) {
      return { ok: false, error: "Invalid email or password." };
    }
    const role = found.role || "user";
    setUser({ id: found.id, name: found.name, email: found.email, role });
    return { ok: true, role };
  };

  const logout = () => setUser(null);

  const currentUserRecord = user
    ? users.find((u) => u.email === user.email) || null
    : null;
  const savedAddresses = currentUserRecord?.addresses || [];

  const saveAddress = (address) => {
    if (!user) return;
    const entry = { ...address, id: Date.now() };
    setUsers((prev) =>
      prev.map((u) =>
        u.email === user.email
          ? { ...u, addresses: [entry, ...(u.addresses || [])] }
          : u
      )
    );
  };

  const deleteAddress = (addressId) => {
    if (!user) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.email === user.email
          ? {
              ...u,
              addresses: (u.addresses || []).filter((a) => a.id !== addressId),
            }
          : u
      )
    );
  };

  const placeOrder = ({ items, total, shippingAddress, paymentMethod }) => {
    const order = {
      id: `PLN-${Date.now().toString().slice(-6)}`,
      userEmail: user?.email || shippingAddress.email?.trim().toLowerCase() || "guest",
      items,
      total,
      shippingAddress,
      paymentMethod,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const userOrders = user
    ? orders.filter((o) => o.userEmail === user.email)
    : [];

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
        savedAddresses,
        saveAddress,
        deleteAddress,
        placeOrder,
        updateOrderStatus,
        userOrders,
        allOrders: orders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
