import React, { useState, useEffect, useRef } from "react";
import Images from "../components/Images";
import Logo from "/src/assets/Logo.png";
import Container from "../components/Container";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { IoBagHandleOutline, IoPersonOutline } from "react-icons/io5";
import { BsListNested } from "react-icons/bs";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import CartDrawer from "../components/CartDrawer";
import SearchModal from "../components/SearchModal";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const { cartCount, setIsCartOpen } = useCart();
  const { user } = useAuth();

  // Scroll detect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Plants Type", path: "/plants-type" },
    { name: "More", path: "/more" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      ref={headerRef}
      className={`py-2.5 fixed w-full z-50 transition-all duration-500
        ${scrolled ? "bg-[#28351eeb] backdrop-blur-md shadow-lg rounded-2xl mt-2" : "bg-transparent"}
      `}
    >
      <Container>
        <div className="flex justify-between items-center">

          {/* Logo */}
          <div className="relative z-50">
            <Link to={"/"}>
              <Images imgSrc={Logo} className="w-full" />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:block">
            <ul className="flex gap-x-15">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-2xl font-medium text-white opacity-80 hover:text-emerald-400 transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-x-6 lg:gap-x-15">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="hidden lg:block text-white text-3xl font-bold hover:text-emerald-300 transition-colors cursor-pointer"
            >
              <CiSearch />
            </button>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open cart"
              className="hidden lg:block relative text-white text-3xl font-bold hover:text-emerald-300 transition-colors cursor-pointer"
            >
              <IoBagHandleOutline />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 min-w-[20px] h-[20px] px-1 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <Link
              to={user ? "/account" : "/login"}
              aria-label={user ? "User Account" : "Login"}
              className="hidden lg:block text-white text-3xl font-bold hover:text-emerald-300 transition-colors"
            >
              <IoPersonOutline />
            </Link>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle mobile menu"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-white text-3xl font-bold hover:text-emerald-300 transition-all z-50"
            >
              <BsListNested />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            fixed top-21 left-0 h-[400px] rounded-2xl w-full bg-[#082505e9] flex flex-col items-center justify-center gap-y-8 transition-all duration-500 lg:hidden
            ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}
          `}
        >
          <ul className="text-center flex flex-col gap-y-6">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-semibold text-white hover:text-emerald-400 min-w-[44px] min-h-[44px] flex items-center justify-center p-2"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <div className="flex gap-x-10 justify-center mt-6 text-white text-3xl">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsSearchOpen(true);
                }}
                aria-label="Search"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <CiSearch />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsCartOpen(true);
                }}
                aria-label="Bag"
                className="relative min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <IoBagHandleOutline />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 min-w-[20px] h-[20px] px-1 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <Link
                to={user ? "/account" : "/login"}
                onClick={() => setIsOpen(false)}
                aria-label={user ? "User Account" : "Login"}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <IoPersonOutline />
              </Link>
            </div>
          </ul>
        </div>
      </Container>
      <CartDrawer />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
};

export default Header;
