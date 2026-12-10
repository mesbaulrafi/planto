import { useState, useEffect } from "react";
import "./App.css";
import RootLayouts from "./layouts/RootLayouts";
import AdminLayout from "./layouts/AdminLayout";
import { Route, Routes } from "react-router-dom";
import Loader from "./components/Loader";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { StoreProvider } from "./context/StoreContext";
import { ToastProvider } from "./context/ToastContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Error from "./pages/Error";
import PlantsType from "./pages/PlantsType";
import Contact from "./pages/Contact";
import More from "./pages/More";
import Privacy from "./pages/Privacy";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Account from "./pages/Account";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (initialLoading) {
    return <Loader />;
  }

  return (
    <ToastProvider>
      <StoreProvider>
        <AuthProvider>
          <CartProvider>
            <Routes>
              <Route path="/" element={<RootLayouts />}>
                <Route index element={<Home />} />
                <Route path="plants-type" element={<PlantsType />} />
                <Route path="plantsType" element={<PlantsType />} />
                <Route path="more" element={<More />} />
                <Route path="contact" element={<Contact />} />
                <Route path="about" element={<About />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="product/:id" element={<ProductDetails />} />
                <Route path="cart" element={<Cart />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="login" element={<Login />} />
                <Route path="account" element={<Account />} />
                <Route path="*" element={<Error />} />
              </Route>
              <Route
                path="/admin"
                element={
                  <ProtectedAdminRoute>
                    <AdminLayout />
                  </ProtectedAdminRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
              </Route>
            </Routes>
          </CartProvider>
        </AuthProvider>
      </StoreProvider>
    </ToastProvider>
  );
}

export default App;
