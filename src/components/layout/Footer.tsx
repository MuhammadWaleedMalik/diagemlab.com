"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaLine } from "react-icons/fa";
import { FiChevronDown, FiArrowRight } from "react-icons/fi";

const footerLinks = {
  about: {
    title: "ABOUT DIAGEMLAB",
    links: [
      { label: "Our Story", href: "/aboutus" },
      { label: "The Science", href: "/aboutus#science" },
      { label: "Sustainability", href: "/aboutus#sustainability" },
      { label: "Certifications", href: "/aboutus#certifications" },
      { label: "Careers", href: "/contactus" },
      { label: "Press & Media", href: "/contactus" },
    ],
  },
  care: {
    title: "CUSTOMER CARE",
    links: [
      { label: "Contact Us", href: "/contactus" },
      { label: "FAQs", href: "/contactus#faq" },
      { label: "Shipping Policy", href: "/contactus#shipping" },
      { label: "Returns & Exchanges", href: "/contactus#returns" },
      { label: "Ring Sizing Guide", href: "/contactus#sizing" },
      { label: "Track My Order", href: "/account" },
    ],
  },
  shop: {
    title: "SHOP",
    links: [
      { label: "All Jewelry", href: "/shop" },
      { label: "New Arrivals", href: "/shop?sort=newest" },
      { label: "Best Sellers", href: "/shop?sort=popular" },
      { label: "Final Sale", href: "/shop?sale=true" },
      { label: "Pricing", href: "/pricing" },
      { label: "Pet Collection", href: "/shop?category=pet" },
    ],
  },
  resources: {
    title: "#VANITYWITHACONSCIENCE",
    links: [
      { label: "Lab Diamond Education", href: "/aboutus" },
      { label: "Gemstone Guide", href: "/aboutus" },
      { label: "Care & Cleaning", href: "/contactus" },
      { label: "Custom Jewelry", href: "/contactus" },
      { label: "Gift Cards", href: "/shop" },
      { label: "My Wishlist", href: "/wishlist" },
    ],
  },
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [currency, setCurrency] = useState("Singapore (SGD $)");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); setTimeout(() => setSubscribed(false), 5000); }
  };

  return (
    <footer className="w-full bg-neutral-950 text-white font-sans">
      {/* Newsletter strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase mb-1">Stay in the loop</p>
            <h3 className="text-[18px] sm:text-[22px] font-luxury font-extrabold tracking-widest uppercase">JOIN THE DIAGEMLAB WORLD</h3>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-0 max-w-md md:max-w-none">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ENTER YOUR EMAIL"
              className="flex-1 md:w-72 bg-white/10 border border-white/20 px-4 py-3 text-[12px] tracking-wider text-white placeholder-white/40 outline-none focus:border-amber-400 transition-colors" />
            <button type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-neutral-950 text-[11px] tracking-widest font-bold uppercase px-6 py-3 transition-colors whitespace-nowrap">
              {subscribed ? "✓ Joined!" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      {/* Main link columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-white/10">
        {Object.values(footerLinks).map((col) => (
          <div key={col.title} className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-white mb-2">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}
                    className="text-[12px] text-neutral-400 hover:text-white transition-colors tracking-wide font-medium hover:translate-x-0.5 inline-block transition-transform">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-5">
        {/* Left: Logo + socials */}
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <Link href="/" className="text-[16px] font-luxury font-extrabold tracking-[0.3em] text-white hover:text-amber-400 transition-colors">
            DIAGEMLAB
          </Link>
          <div className="flex items-center gap-4">
            {[
              { href: "https://facebook.com", icon: <FaFacebookF size={13} />, label: "Facebook" },
              { href: "https://instagram.com", icon: <FaInstagram size={14} />, label: "Instagram" },
              { href: "https://wa.me/6512345678", icon: <FaWhatsapp size={14} />, label: "WhatsApp" },
              { href: "https://line.me", icon: <FaLine size={14} />, label: "Line" },
            ].map(({ href, icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className="text-neutral-400 hover:text-amber-400 transition-colors" aria-label={label}>
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Center: Copyright */}
        <p className="text-[11px] text-neutral-500 text-center tracking-wide font-medium order-last md:order-none">
          © {new Date().getFullYear()} Diagemlab Pte. Ltd. · All rights reserved
        </p>

        {/* Right: Currency + legal */}
        <div className="flex items-center gap-5">
          {/* Currency picker */}
          <div className="relative">
            <button onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1.5 text-[11px] font-bold text-neutral-400 hover:text-white transition-colors uppercase tracking-wider">
              {currency.split("(")[1]?.replace(")", "") || "SGD $"} <FiChevronDown size={12} />
            </button>
            {currencyOpen && (
              <div className="absolute bottom-full mb-2 right-0 w-52 bg-neutral-900 border border-white/10 py-1 shadow-2xl">
                {["Singapore (SGD $)", "United States (USD $)", "Europe (EUR €)", "Hong Kong (HKD $)"].map((c) => (
                  <button key={c} onClick={() => { setCurrency(c); setCurrencyOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-[11px] tracking-wider hover:bg-white/10 transition-colors ${currency === c ? "text-amber-400 font-bold" : "text-neutral-400"}`}>
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-4 text-[11px] text-neutral-500">
            <Link href="/contactus" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/contactus" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
