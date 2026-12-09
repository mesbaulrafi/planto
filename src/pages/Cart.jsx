import React from "react";
import { Link } from "react-router-dom";
import { IoAdd, IoRemove, IoTrashOutline } from "react-icons/io5";
import Container from "../components/Container";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    wishlist,
    updateQuantity,
    removeFromCart,
    clearCart,
    addToCart,
    toggleWishlist,
    cartTotal,
  } = useCart();

  return (
    <Container className="pt-28 pb-16 text-white">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl sm:text-4xl font-semibold">Shopping Cart</h2>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="border border-white/30 px-4 py-2 rounded-xl text-sm hover:bg-white/10 transition-colors cursor-pointer"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-[5px] p-10 text-center">
          <p className="text-xl text-white/75 mb-6">Your cart is empty.</p>
          <Link
            to="/plants-type"
            className="inline-block border border-white px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
          >
            Browse Plants
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="border-2 border-white/10 rounded-3xl bg-white/5 backdrop-blur-[5px] p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain rounded-2xl bg-white/5 p-2"
                  />
                  <div>
                    <h3 className="text-xl font-medium">{item.name}</h3>
                    <p className="text-sm text-white/60">{item.category}</p>
                    <p className="text-lg font-semibold mt-1">Rs. {item.price}/-</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 border border-white/20 rounded-xl p-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer"
                    >
                      <IoRemove />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer"
                    >
                      <IoAdd />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/20 text-white/70 hover:text-red-400 cursor-pointer"
                  >
                    <IoTrashOutline className="text-xl" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-[5px] p-6 h-fit">
            <h3 className="text-2xl font-semibold mb-4">Order Summary</h3>
            <div className="flex justify-between py-2 text-white/80">
              <span>Subtotal</span>
              <span>Rs. {cartTotal}/-</span>
            </div>
            <div className="flex justify-between py-2 text-white/80 border-b border-white/10 pb-4">
              <span>Delivery</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between py-4 text-xl font-bold">
              <span>Total</span>
              <span>Rs. {cartTotal}/-</span>
            </div>
            <Link
              to="/checkout"
              className="block w-full text-center bg-white text-black font-semibold py-3 rounded-xl hover:bg-white/90 transition-colors mt-2"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}

      {wishlist.length > 0 && (
        <div className="mt-14">
          <h3 className="text-2xl font-semibold mb-6">Saved in Wishlist</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="border-2 border-white/10 rounded-3xl bg-white/5 p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src={item.image} alt={item.name} className="w-14 h-14 object-contain" />
                  <div className="min-w-0">
                    <h4 className="font-medium truncate">{item.name}</h4>
                    <p className="text-sm text-white/65">Rs. {item.price}/-</p>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => addToCart(item, 1)}
                    className="border border-white/40 px-3 py-1.5 rounded-xl text-sm hover:bg-white/10 cursor-pointer"
                  >
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    className="text-white/60 hover:text-red-400 px-2 cursor-pointer"
                    aria-label="Remove from wishlist"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Container>
  );
};

export default Cart;
