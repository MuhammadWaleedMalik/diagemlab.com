"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaLine } from "react-icons/fa";
import { FiMenu, FiSearch, FiUser, FiShoppingBag, FiChevronDown, FiHeart, FiX, FiChevronLeft, FiChevronRight, FiLogIn } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useUser } from "@/context/UserContext";
import DrawerMenu from "./DrawerMenu";
import { useRouter } from "next/navigation";

export default function Header() {
  const { cartCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { isLoggedIn, user, logout } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currencyDropdown, setCurrencyDropdown] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("SINGAPORE (SGD $)");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeAnnouncement, setActiveAnnouncement] = useState(0);
  const router = useRouter();

  const announcementItems = [
    { text: "✦ FREE SHIPPING ON ORDERS OVER SGD 300 ✦", href: "/shop" },
    { text: "✦ NEW: INFINITY LINK DIAMOND BRACELET ✦", href: "/product/dg-06" },
    { text: "✦ USE CODE DIAGEM10 FOR 10% OFF YOUR FIRST ORDER ✦", href: "/shop" },
    { text: "✦ COMPLIMENTARY GIFT WRAPPING ON ALL ORDERS ✦", href: "/shop" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAnnouncement((prev) => (prev + 1) % announcementItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = () => {
      setCurrencyDropdown(false);
    };
    if (currencyDropdown) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [currencyDropdown]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="w-full flex flex-col z-40 bg-white border-b border-neutral-100 relative">
      {/* ── TOP BAR ── */}
      <div className="w-full bg-neutral-950 text-white py-2 px-4 sm:px-8 flex flex-col md:flex-row justify-between items-center text-[10px] sm:text-[11px] font-medium tracking-[0.15em]">
        {/* Social Icons */}
        <div className="flex items-center space-x-4 mb-1.5 md:mb-0">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors" aria-label="Facebook">
            <FaFacebookF size={12} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors" aria-label="Instagram">
            <FaInstagram size={13} />
          </a>
          <a href="https://wa.me/6512345678" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors" aria-label="WhatsApp">
            <FaWhatsapp size={13} />
          </a>
          <a href="https://line.me" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors" aria-label="Line">
            <FaLine size={13} />
          </a>
        </div>

        {/* Announcement Carousel */}
        <div className="flex items-center gap-3 font-semibold text-center flex-1 justify-center mb-1.5 md:mb-0">
          <button
            onClick={() => setActiveAnnouncement((p) => (p - 1 + announcementItems.length) % announcementItems.length)}
            className="hover:text-amber-400 transition-colors"
            aria-label="Previous"
          >
            <FiChevronLeft size={13} />
          </button>
          <Link href={announcementItems[activeAnnouncement].href} className="hover:text-amber-400 transition-colors text-[10px] tracking-[0.2em]">
            {announcementItems[activeAnnouncement].text}
          </Link>
          <button
            onClick={() => setActiveAnnouncement((p) => (p + 1) % announcementItems.length)}
            className="hover:text-amber-400 transition-colors"
            aria-label="Next"
          >
            <FiChevronRight size={13} />
          </button>
        </div>

        {/* Right: Wishlist + Currency + Dynamic Auth Actions */}
        <div className="flex items-center space-x-5" onClick={(e) => e.stopPropagation()}>
          <Link href="/wishlist" className="hover:text-amber-400 transition-colors flex items-center gap-1 font-bold">
            WISHLIST {wishlistCount > 0 && <span className="text-amber-400">({wishlistCount})</span>}
          </Link>

          <div className="relative">
            <button
              onClick={() => { setCurrencyDropdown(!currencyDropdown); }}
              className="hover:text-amber-400 transition-colors flex items-center gap-1 font-bold uppercase"
            >
              {selectedCurrency.split(" ")[0]} <FiChevronDown size={11} />
            </button>
            {currencyDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-white text-neutral-900 border border-neutral-200 shadow-xl py-1 z-50 text-[11px] tracking-wider uppercase">
                {["SINGAPORE (SGD $)", "UNITED STATES (USD $)", "EUROPE (EUR €)", "HONG KONG (HKD $)", "AUSTRALIA (AUD $)"].map((c) => (
                  <button key={c} onClick={() => { setSelectedCurrency(c); setCurrencyDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 hover:bg-neutral-50 transition-colors ${selectedCurrency === c ? "font-bold text-neutral-900" : "text-neutral-600"}`}>
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="h-3 w-[1px] bg-neutral-700 hidden sm:block" />

          {isLoggedIn ? (
            <div className="flex items-center space-x-4">
              {user?.role === "admin" && (
                <Link href="/admin/dashboard" className="text-amber-400 hover:text-white transition-colors font-bold uppercase tracking-widest">
                  Dashboard
                </Link>
              )}
              <Link href="/account" className="hover:text-amber-400 transition-colors font-bold uppercase tracking-widest">
                Hi, {user?.name.split(" ")[0]}
              </Link>
              <button
                onClick={async () => {
                  await logout();
                  router.push("/");
                }}
                className="hover:text-red-400 transition-colors font-bold uppercase tracking-widest cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link href="/login" className="hover:text-amber-400 transition-colors font-bold uppercase tracking-widest">
                Login
              </Link>
              <Link href="/signup" className="hover:text-amber-400 transition-colors font-bold uppercase tracking-widest">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ── MAIN HEADER ── */}
      <div className={`w-full bg-white transition-all duration-300 py-4 px-4 sm:px-8 flex justify-between items-center ${isScrolled ? "shadow-sm border-b border-neutral-100" : ""}`}>
        {/* Hamburger */}
        <button onClick={() => setIsMenuOpen(true)} className="text-neutral-900 hover:opacity-70 transition-opacity p-1" aria-label="Open navigation menu">
          <FiMenu size={24} />
        </button>

        {/* Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <Link href="/" className="text-[18px] sm:text-[22px] font-luxury font-extrabold tracking-[0.3em] text-neutral-900 hover:text-neutral-700 transition-colors block text-center">
            DIAGEMLAB
          </Link>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-3 sm:space-x-4 text-neutral-950">
          {/* Account */}
          <Link href={isLoggedIn ? "/account" : "/login"} className="hover:opacity-70 transition-opacity p-1 relative" aria-label={isLoggedIn ? "Account" : "Login"}>
            <FiUser size={22} />
            {isLoggedIn && (
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-green-500 rounded-full border border-white" />
            )}
          </Link>

          {/* Wishlist */}
          <Link href="/wishlist" className="hover:opacity-70 transition-opacity p-1 relative" aria-label="Wishlist">
            <FiHeart size={21} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white font-sans text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Search */}
          <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="hover:opacity-70 transition-opacity p-1" aria-label="Search">
            {isSearchOpen ? <FiX size={22} /> : <FiSearch size={22} />}
          </button>

          {/* Cart */}
          <button onClick={() => setIsCartOpen(true)} className="hover:opacity-70 transition-opacity p-1 relative" aria-label="Shopping cart">
            <FiShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-neutral-900 text-white font-sans text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ── SEARCH OVERLAY ── */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-neutral-200 shadow-lg py-6 px-4 sm:px-8 z-40">
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center border border-neutral-300 px-5 py-3 bg-neutral-50">
            <FiSearch size={18} className="text-neutral-400 mr-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search rings, earrings, necklaces, lab diamonds..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none text-neutral-800 text-[13px] bg-transparent tracking-wide"
              autoFocus
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery("")} className="text-neutral-400 hover:text-neutral-600 mr-3">
                <FiX size={15} />
              </button>
            )}
            <button type="submit" className="bg-neutral-900 text-white px-5 py-2 text-[11px] uppercase tracking-widest font-bold hover:bg-neutral-700 transition-colors">
              Search
            </button>
          </form>
          <div className="max-w-2xl mx-auto mt-3 flex gap-2 flex-wrap">
            {["Rings", "Diamond Earrings", "Gold Necklace", "Lab Sapphire"].map((term) => (
              <button key={term} onClick={() => { setSearchQuery(term); }}
                className="text-[10px] uppercase tracking-wider font-semibold border border-neutral-200 px-3 py-1.5 text-neutral-500 hover:border-neutral-900 hover:text-neutral-900 transition-colors">
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Drawer Menu */}
      <DrawerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}
