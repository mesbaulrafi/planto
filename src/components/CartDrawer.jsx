import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { IoClose, IoTrashOutline, IoAdd, IoRemove, IoHeartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";

const CartDrawer = () => {
  const {
    cart,
    wishlist,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    addToCart,
    toggleWishlist,
    cartCount,
    cartTotal,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="w-full max-w-md h-full bg-[#131b11]/95 border-l border-white/15 backdrop-blur-xl text-white flex flex-col justify-between p-6 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Cart Drawer"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <h3 className="text-2xl font-semibold">Your Cart ({cartCount})</h3>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart drawer"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <IoClose className="text-2xl" />
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="py-16 text-center text-white/70">
              <p className="text-lg mb-4">Your cart is currently empty.</p>
              <Link
                to="/plants-type"
                onClick={() => setIsCartOpen(false)}
                className="inline-block border border-white/40 px-6 py-2.5 rounded-xl text-white hover:bg-white/10 transition-colors"
              >
                Explore Plants
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-white/10 my-4">
              {cart.map((item) => (
                <li key={item.id} className="py-4 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain rounded-xl bg-white/5 p-1 border border-white/10 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-base truncate">{item.name}</h4>
                    <p className="text-sm text-white/65">Rs. {item.price}/-</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 rounded-lg border border-white/25 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                      >
                        <IoRemove />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 rounded-lg border border-white/25 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                      >
                        <IoAdd />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center text-white/60 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <IoTrashOutline className="text-lg" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {wishlist.length > 0 && (
            <div className="mt-6 pt-4 border-t border-white/10">
              <h4 className="text-sm uppercase tracking-wider text-white/60 mb-3 flex items-center gap-2">
                <IoHeartOutline /> Wishlist ({wishlist.length})
              </h4>
              <ul className="space-y-2.5">
                {wishlist.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 rounded-xl p-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img src={item.image} alt={item.name} className="w-10 h-10 object-contain" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        <p className="text-xs text-white/60">Rs. {item.price}/-</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => addToCart(item, 1)}
                        className="text-xs border border-white/40 px-2.5 py-1 rounded-lg hover:bg-white/10 cursor-pointer"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        aria-label="Remove from wishlist"
                        className="text-xs text-white/60 hover:text-red-400 px-1.5 py-1 cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="pt-4 border-t border-white/15 space-y-3">
            <div className="flex justify-between text-lg font-semibold">
              <span>Subtotal</span>
              <span>Rs. {cartTotal}/-</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="text-center border border-white/40 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="text-center bg-emerald-500/80 hover:bg-emerald-500 text-white font-medium py-2.5 rounded-xl transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
