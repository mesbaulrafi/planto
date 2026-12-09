import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import Container from "../components/Container";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const PAYMENT_METHODS = [
  {
    id: "Cash on Delivery",
    label: "Cash on Delivery",
    description: "Pay in cash when your plants arrive at your doorstep.",
  },
  {
    id: "SSLCommerz",
    label: "SSLCommerz",
    description: "Pay securely via bKash, Nagad, Rocket, or local cards.",
  },
  {
    id: "Stripe",
    label: "Stripe",
    description: "International credit & debit cards (Visa, Mastercard, Amex).",
  },
];

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user, savedAddresses, saveAddress, placeOrder } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    street: "",
    city: "",
    postalCode: "",
  });
  const [saveToProfile, setSaveToProfile] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleSelectSavedAddress = (addr) => {
    setForm({
      fullName: addr.fullName || user?.name || "",
      email: addr.email || user?.email || "",
      phone: addr.phone || "",
      street: addr.street || "",
      city: addr.city || "",
      postalCode: addr.postalCode || "",
    });
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.street.trim() ||
      !form.city.trim()
    ) {
      setError("Please fill in all required shipping address fields.");
      return;
    }

    if (user && saveToProfile) {
      const alreadySaved = savedAddresses.some(
        (a) =>
          a.street === form.street.trim() &&
          a.city === form.city.trim() &&
          a.phone === form.phone.trim()
      );
      if (!alreadySaved) {
        saveAddress({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          street: form.street.trim(),
          city: form.city.trim(),
          postalCode: form.postalCode.trim(),
        });
      }
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const order = placeOrder({
        items: cart,
        total: cartTotal,
        shippingAddress: {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          street: form.street.trim(),
          city: form.city.trim(),
          postalCode: form.postalCode.trim(),
        },
        paymentMethod,
      });

      clearCart();
      setIsSubmitting(false);
      setConfirmedOrder(order);
      showToast(`Order #${order.id} placed successfully!`, "success");
    }, 500);
  };

  if (confirmedOrder) {
    return (
      <Container className="pt-28 pb-16 text-white">
        <div className="max-w-2xl mx-auto border-2 border-white/15 rounded-[35px] bg-white/5 backdrop-blur-md p-8 sm:p-10 text-center">
          <IoCheckmarkCircleOutline className="text-6xl text-emerald-400 mx-auto mb-4" />
          <h1 className="text-3xl sm:text-4xl font-semibold mb-2">
            Order Confirmed!
          </h1>
          <p className="text-white/75 mb-6">
            Thank you for shopping with Planto. Your order{" "}
            <span className="text-emerald-300 font-semibold">
              #{confirmedOrder.id}
            </span>{" "}
            has been placed.
          </p>

          <div className="text-left border border-white/15 rounded-2xl bg-white/5 p-5 space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Payment Method</span>
              <span className="font-medium">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Shipping To</span>
              <span className="font-medium text-right">
                {confirmedOrder.shippingAddress.fullName},{" "}
                {confirmedOrder.shippingAddress.street},{" "}
                {confirmedOrder.shippingAddress.city}
              </span>
            </div>
            <div className="border-t border-white/10 pt-3 space-y-1.5">
              {confirmedOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-white/80">
                    {item.name} × {item.quantity}
                  </span>
                  <span>Rs. {item.price * item.quantity}/-</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3 flex justify-between text-lg font-semibold">
              <span>Total Paid</span>
              <span>Rs. {confirmedOrder.total}/-</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {user && (
              <Link
                to="/account"
                className="border border-white/50 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                View Order History
              </Link>
            )}
            <Link
              to="/plants-type"
              className="bg-white text-black font-semibold px-6 py-3 rounded-xl hover:bg-white/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  if (cart.length === 0) {
    return (
      <Container className="pt-28 pb-16 text-white text-center">
        <div className="max-w-xl mx-auto border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-md p-10">
          <h2 className="text-3xl font-semibold mb-4">Your Cart is Empty</h2>
          <p className="text-white/70 mb-6">
            Add some plants to your cart before proceeding to checkout.
          </p>
          <Link
            to="/plants-type"
            className="inline-block border border-white px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
          >
            Browse Plants
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="pt-28 pb-16 text-white">
      <h1 className="text-3xl sm:text-4xl font-semibold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Shipping + Payment Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 space-y-6 border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-md p-6 sm:p-8"
        >
          {!user && (
            <div className="border border-white/15 rounded-2xl bg-white/5 p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-white/75">
                Have an account? Sign in to save addresses and track orders.
              </p>
              <Link
                to="/login"
                className="text-sm border border-white/40 px-4 py-1.5 rounded-xl hover:bg-white/10"
              >
                Login / Register
              </Link>
            </div>
          )}

          {user && savedAddresses.length > 0 && (
            <div>
              <h3 className="text-lg font-medium mb-3">Saved Addresses</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedAddresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => handleSelectSavedAddress(addr)}
                    className="text-left border border-white/20 rounded-2xl p-3 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <p className="font-medium text-sm">{addr.fullName}</p>
                    <p className="text-xs text-white/65">
                      {addr.street}, {addr.city} {addr.postalCode}
                    </p>
                    <p className="text-xs text-white/55 mt-0.5">{addr.phone}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-semibold mb-4">Shipping Address</h2>
            {error && (
              <p className="mb-4 text-sm text-red-300 bg-red-500/10 border border-red-400/30 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full Name *"
                className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address *"
                className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
              />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number *"
                className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
              />
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="City *"
                className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
              />
              <input
                type="text"
                name="street"
                value={form.street}
                onChange={handleChange}
                placeholder="Street Address / House & Road *"
                className="sm:col-span-2 w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
              />
              <input
                type="text"
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
                placeholder="Postal Code"
                className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
              />
            </div>

            {user && (
              <label className="flex items-center gap-2.5 mt-4 text-sm text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveToProfile}
                  onChange={(e) => setSaveToProfile(e.target.checked)}
                  className="accent-emerald-400 w-4 h-4"
                />
                Save this address to my profile
              </label>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Payment Method</h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`flex items-start gap-3 border rounded-2xl p-4 cursor-pointer transition-colors ${
                    paymentMethod === method.id
                      ? "border-emerald-400 bg-emerald-500/10"
                      : "border-white/15 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 accent-emerald-400"
                  />
                  <div>
                    <p className="font-medium">{method.label}</p>
                    <p className="text-sm text-white/65">{method.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black font-semibold text-lg py-3.5 rounded-2xl hover:bg-white/90 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Processing Order...
              </>
            ) : (
              `Place Order (Rs. ${cartTotal}/-)`
            )}
          </button>
        </form>

        {/* Right: Order Summary */}
        <div className="border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-md p-6 h-fit">
          <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
          <ul className="divide-y divide-white/10 mb-4">
            {cart.map((item) => (
              <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-contain rounded-xl bg-white/5 p-1 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-white/60">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="text-sm font-medium shrink-0">
                  Rs. {item.price * item.quantity}/-
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between text-white/75">
              <span>Subtotal</span>
              <span>Rs. {cartTotal}/-</span>
            </div>
            <div className="flex justify-between text-white/75">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/10">
              <span>Total</span>
              <span>Rs. {cartTotal}/-</span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Checkout;
