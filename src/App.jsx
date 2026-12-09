import { lazy, Suspense } from "react";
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

const lazyLoad = (component) => {
  return lazy(() => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(component());
      }, 2000);
    });
  });
};

const Home = lazyLoad(() => import("./pages/Home"));
const About = lazyLoad(() => import("./pages/About"));
const Error = lazyLoad(() => import("./pages/Error"));
const PlantsType = lazyLoad(() => import("./pages/PlantsType"));
const Contact = lazyLoad(() => import("./pages/Contact"));
const More = lazyLoad(() => import("./pages/More"));
const Privacy = lazyLoad(() => import("./pages/Privacy"));
const ProductDetails = lazyLoad(() => import("./pages/ProductDetails"));
const Cart = lazyLoad(() => import("./pages/Cart"));
const Checkout = lazyLoad(() => import("./pages/Checkout"));
const Login = lazyLoad(() => import("./pages/Login"));
const Account = lazyLoad(() => import("./pages/Account"));
const AdminDashboard = lazyLoad(() => import("./pages/AdminDashboard"));

function App() {
  return (
    <ToastProvider>
      <StoreProvider>
        <AuthProvider>
          <CartProvider>
            <Suspense fallback={<Loader />}>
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
            </Suspense>
          </CartProvider>
        </AuthProvider>
      </StoreProvider>
    </ToastProvider>
  );
}

export default App;