import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoTrashOutline, IoLogOutOutline } from "react-icons/io5";
import Container from "../components/Container";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Account = () => {
  const {
    user,
    logout,
    savedAddresses,
    saveAddress,
    deleteAddress,
    userOrders,
  } = useAuth();
  const { wishlist, addToCart, toggleWishlist, setIsCartOpen } = useCart();

  const [activeTab, setActiveTab] = useState("orders");
  const [addressForm, setAddressForm] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    postalCode: "",
  });

  if (!user) {
    return (
      <Container className="pt-28 pb-16 text-white text-center">
        <div className="max-w-md mx-auto border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-md p-10">
          <h2 className="text-3xl font-semibold mb-3">Sign In Required</h2>
          <p className="text-white/70 mb-6">
            Please log in or create an account to access your profile, order
            history, saved addresses, and wishlist.
          </p>
          <Link
            to="/login"
            className="inline-block bg-white text-black font-semibold px-8 py-3 rounded-xl hover:bg-white/90 transition-colors"
          >
            Go to Login / Register
          </Link>
        </div>
      </Container>
    );
  }

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!addressForm.street.trim() || !addressForm.city.trim() || !addressForm.phone.trim()) {
      return;
    }
    saveAddress({
      fullName: addressForm.fullName.trim() || user.name,
      email: user.email,
      phone: addressForm.phone.trim(),
      street: addressForm.street.trim(),
      city: addressForm.city.trim(),
      postalCode: addressForm.postalCode.trim(),
    });
    setAddressForm({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      postalCode: "",
    });
  };

  return (
    <Container className="pt-28 pb-16 text-white">
      {/* User Header */}
      <div className="border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-md p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{user.name}</h1>
          <p className="text-white/65 mt-1">{user.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {user.role === "admin" && (
            <Link
              to="/admin"
              className="border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 px-5 py-2.5 rounded-xl hover:bg-emerald-500/25 transition-colors"
            >
              Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 border border-white/35 px-5 py-2.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
          >
            <IoLogOutOutline className="text-xl" /> Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={`px-5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
            activeTab === "orders"
              ? "bg-white text-black border-white font-semibold"
              : "border-white/25 text-white/80 hover:bg-white/10"
          }`}
        >
          Order History ({userOrders.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("addresses")}
          className={`px-5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
            activeTab === "addresses"
              ? "bg-white text-black border-white font-semibold"
              : "border-white/25 text-white/80 hover:bg-white/10"
          }`}
        >
          Saved Addresses ({savedAddresses.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("wishlist")}
          className={`px-5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
            activeTab === "wishlist"
              ? "bg-white text-black border-white font-semibold"
              : "border-white/25 text-white/80 hover:bg-white/10"
          }`}
        >
          Wishlist ({wishlist.length})
        </button>
      </div>

      {/* Order History Tab */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          {userOrders.length === 0 ? (
            <div className="border-2 border-white/10 rounded-[35px] bg-white/5 p-10 text-center text-white/70">
              <p className="text-lg mb-4">You haven't placed any orders yet.</p>
              <Link
                to="/plants-type"
                className="inline-block border border-white/40 px-6 py-2.5 rounded-xl text-white hover:bg-white/10"
              >
                Explore Plants
              </Link>
            </div>
          ) : (
            userOrders.map((order) => (
              <div
                key={order.id}
                className="border-2 border-white/10 rounded-3xl bg-white/5 backdrop-blur-md p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div>
                    <p className="text-lg font-semibold">Order #{order.id}</p>
                    <p className="text-xs text-white/55">
                      {new Date(order.createdAt).toLocaleString()} ·{" "}
                      {order.paymentMethod}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      {order.status}
                    </span>
                    <span className="text-lg font-semibold">
                      Rs. {order.total}/-
                    </span>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between text-sm text-white/80"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>Rs. {item.price * item.quantity}/-</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-white/60">
                  Shipped to: {order.shippingAddress.fullName},{" "}
                  {order.shippingAddress.street}, {order.shippingAddress.city}{" "}
                  {order.shippingAddress.postalCode} ({order.shippingAddress.phone})
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Saved Addresses Tab */}
      {activeTab === "addresses" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {savedAddresses.length === 0 ? (
              <div className="border-2 border-white/10 rounded-3xl bg-white/5 p-8 text-white/70">
                No saved addresses yet. Add one using the form.
              </div>
            ) : (
              savedAddresses.map((addr) => (
                <div
                  key={addr.id}
                  className="border-2 border-white/10 rounded-3xl bg-white/5 p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold">{addr.fullName}</p>
                    <p className="text-sm text-white/75 mt-1">
                      {addr.street}, {addr.city} {addr.postalCode}
                    </p>
                    <p className="text-xs text-white/55 mt-1">{addr.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    aria-label="Delete address"
                    className="text-white/60 hover:text-red-400 p-2 cursor-pointer"
                  >
                    <IoTrashOutline className="text-xl" />
                  </button>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleAddAddress}
            className="border-2 border-white/10 rounded-3xl bg-white/5 p-6 space-y-4 h-fit"
          >
            <h3 className="text-xl font-semibold">Add New Address</h3>
            <input
              type="text"
              value={addressForm.fullName}
              onChange={(e) =>
                setAddressForm((p) => ({ ...p, fullName: e.target.value }))
              }
              placeholder="Recipient Name"
              className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none"
            />
            <input
              type="tel"
              value={addressForm.phone}
              onChange={(e) =>
                setAddressForm((p) => ({ ...p, phone: e.target.value }))
              }
              placeholder="Phone Number *"
              required
              className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none"
            />
            <input
              type="text"
              value={addressForm.street}
              onChange={(e) =>
                setAddressForm((p) => ({ ...p, street: e.target.value }))
              }
              placeholder="Street Address *"
              required
              className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={addressForm.city}
                onChange={(e) =>
                  setAddressForm((p) => ({ ...p, city: e.target.value }))
                }
                placeholder="City *"
                required
                className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none"
              />
              <input
                type="text"
                value={addressForm.postalCode}
                onChange={(e) =>
                  setAddressForm((p) => ({ ...p, postalCode: e.target.value }))
                }
                placeholder="Postal Code"
                className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white text-black font-semibold py-3 rounded-2xl hover:bg-white/90 transition-colors cursor-pointer"
            >
              Save Address
            </button>
          </form>
        </div>
      )}

      {/* Wishlist Tab */}
      {activeTab === "wishlist" && (
        <div>
          {wishlist.length === 0 ? (
            <div className="border-2 border-white/10 rounded-[35px] bg-white/5 p-10 text-center text-white/70">
              <p className="text-lg mb-4">Your wishlist is empty.</p>
              <Link
                to="/plants-type"
                className="inline-block border border-white/40 px-6 py-2.5 rounded-xl text-white hover:bg-white/10"
              >
                Browse Plants
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="border-2 border-white/10 rounded-3xl bg-white/5 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-contain"
                    />
                    <div>
                      <Link
                        to={`/product/${item.id}`}
                        className="font-semibold text-lg hover:text-emerald-300"
                      >
                        {item.name}
                      </Link>
                      <p className="text-sm text-white/65">Rs. {item.price}/-</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(item, 1);
                        setIsCartOpen(true);
                      }}
                      className="flex-1 border border-white/40 py-2 rounded-xl text-sm hover:bg-white/10 cursor-pointer"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      className="border border-white/20 px-4 py-2 rounded-xl text-sm text-white/70 hover:text-red-400 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </Container>
  );
};

export default Account;
