import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { IoClose, IoBagHandleSharp } from "react-icons/io5";
import { useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const { products } = useStore();
  const { addToCart, setIsCartOpen } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.plantType.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : products;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#131b11]/95 border border-white/20 rounded-3xl p-5 sm:p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search plants"
      >
        <div className="flex items-center gap-3 border-b border-white/15 pb-3">
          <CiSearch className="text-2xl text-white/70 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plants by name, category, or type..."
            className="w-full bg-transparent outline-none text-base sm:text-lg text-white placeholder:text-white/45"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/10 cursor-pointer"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>

        <div className="mt-4 max-h-80 overflow-y-auto space-y-2">
          {results.length === 0 ? (
            <p className="text-center text-white/60 py-8">No plants found matching "{query}".</p>
          ) : (
            results.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <Link
                  to={`/product/${item.id}`}
                  onClick={onClose}
                  className="flex items-center gap-3 flex-1 min-w-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-medium truncate">{item.name}</h4>
                    <p className="text-xs text-white/60 truncate">
                      {item.category} · {item.plantType} · Rs. {item.price}/-
                    </p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(item, 1);
                    onClose();
                    setIsCartOpen(true);
                  }}
                  aria-label={`Add ${item.name} to cart`}
                  className="border border-white/40 p-2.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <IoBagHandleSharp className="text-lg" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
