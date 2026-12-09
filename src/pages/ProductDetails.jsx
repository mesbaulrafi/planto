import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { IoBagHandleSharp, IoHeart, IoHeartOutline } from "react-icons/io5";
import Container from "../components/Container";
import { useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useStore();
  const product = products.find((p) => String(p.id) === id);
  const [qty, setQty] = useState(1);
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useCart();

  if (!product) {
    return (
      <Container className="pt-28 pb-16 text-center text-white">
        <h2 className="text-3xl font-semibold mb-4">Product Not Found</h2>
        <Link
          to="/plants-type"
          className="inline-block border border-white/50 px-6 py-2.5 rounded-xl hover:bg-white/10"
        >
          Back to Plants
        </Link>
      </Container>
    );
  }

  const wishlisted = isInWishlist(product.id);

  return (
    <Container className="pt-28 pb-16 text-white">
      <div className="border-2 border-white/10 rounded-[35px] sm:rounded-[45px] bg-white/5 backdrop-blur-[5px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-64 h-64 sm:w-80 sm:h-80 object-contain"
          />
        </div>

        <div className="space-y-5">
          <p className="text-sm uppercase tracking-widest text-emerald-300">
            {product.category} · {product.plantType}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold">{product.name}</h1>
          <p className="text-2xl sm:text-3xl font-medium text-white/90">
            Rs. {product.price}/-
          </p>
          <p className="text-white/75 text-base sm:text-lg leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="border border-white/15 rounded-2xl p-3 bg-white/5">
              <p className="text-xs text-white/55">Light</p>
              <p className="text-sm font-medium mt-1">{product.careInfo.light}</p>
            </div>
            <div className="border border-white/15 rounded-2xl p-3 bg-white/5">
              <p className="text-xs text-white/55">Water</p>
              <p className="text-sm font-medium mt-1">{product.careInfo.water}</p>
            </div>
            <div className="border border-white/15 rounded-2xl p-3 bg-white/5">
              <p className="text-xs text-white/55">Humidity</p>
              <p className="text-sm font-medium mt-1">{product.careInfo.humidity}</p>
            </div>
          </div>

          <p className="text-sm text-white/60">In Stock: {product.stock}</p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center border border-white/30 rounded-xl">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-2.5 text-lg cursor-pointer"
              >
                -
              </button>
              <span className="px-4 font-medium">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="px-4 py-2.5 text-lg cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(product, qty);
                setIsCartOpen(true);
              }}
              className="flex items-center gap-2 border border-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            >
              <IoBagHandleSharp /> Add to Cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="border border-white/40 p-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            >
              {wishlisted ? (
                <IoHeart className="text-2xl text-emerald-400" />
              ) : (
                <IoHeartOutline className="text-2xl" />
              )}
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ProductDetails;
