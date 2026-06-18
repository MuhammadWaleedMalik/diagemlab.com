"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiCheck, FiArrowRight, FiStar, FiShield, FiZap } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";

const PLANS = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Begin your conscious jewelry journey",
    price: 299,
    originalPrice: null,
    badge: null,
    color: "border-neutral-200",
    headerBg: "bg-neutral-50",
    features: [
      "1 lab-grown diamond piece",
      "Standard sterling silver setting",
      "GIA-equivalent certificate",
      "60-day free returns",
      "Standard shipping (5–7 days)",
      "1-year warranty",
    ],
    ctaText: "Select Basic",
    icon: FiStar,
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Our most popular collection tier",
    price: 999,
    originalPrice: 1299,
    badge: "Most Popular",
    color: "border-neutral-900",
    headerBg: "bg-neutral-950",
    headerText: "text-white",
    features: [
      "Full collection access (rings, earrings, necklaces)",
      "18K recycled gold or platinum setting",
      "IGI Certified lab-grown diamonds",
      "Complimentary engraving",
      "Priority express shipping (2–3 days)",
      "Free luxury gift box & ribbon",
      "2-year comprehensive warranty",
      "Free resize once within 12 months",
    ],
    ctaText: "Select Standard",
    icon: FiShield,
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Custom-crafted to your vision",
    price: 2500,
    originalPrice: null,
    badge: "Exclusive",
    color: "border-amber-400",
    headerBg: "bg-gradient-to-br from-amber-950 to-neutral-950",
    headerText: "text-white",
    features: [
      "Fully custom design consultation",
      "Platinum or 22K gold setting",
      "Premium VVS1 lab-grown diamonds",
      "Bespoke hand-engraving",
      "White-glove delivery (24h)",
      "Collector's presentation case",
      "Lifetime craftsmanship warranty",
      "Annual complimentary cleaning",
      "Dedicated personal jeweler",
    ],
    ctaText: "Select Premium",
    icon: FiZap,
  },
];

const QUICK_ITEMS = [
  { id: "dg-01", name: "Aura Solitaire Ring", price: 1850, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&auto=format&fit=crop&q=80" },
  { id: "dg-03", name: "Helix Emerald Studs", price: 850, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&auto=format&fit=crop&q=80" },
  { id: "dg-05", name: "Elysian Sapphire Pendant", price: 1490, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&auto=format&fit=crop&q=80" },
  { id: "dg-06", name: "Infinity Link Bracelet", price: 3200, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&auto=format&fit=crop&q=80" },
];

export default function PricingPage() {
  const { addToCart } = useCart();
  const { user, isLoggedIn } = useUser();
  const [billingCycle, setBillingCycle] = useState<"one-time" | "layaway">("one-time");

  return (
    <div className="w-full flex-1 flex flex-col bg-white font-sans pb-20">
      {/* Hero */}
      <section className="bg-neutral-950 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(180,140,60,0.15),_transparent_70%)] pointer-events-none" />
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-4 relative z-10">Transparent Pricing</span>
        <h1 className="text-3xl sm:text-5xl font-luxury font-extrabold tracking-widest uppercase relative z-10 mb-4">
          INVESTMENT IN BRILLIANCE
        </h1>
        <p className="text-[14px] text-neutral-300 max-w-xl mx-auto leading-relaxed tracking-wide relative z-10">
          Lab-grown diamonds at 60–80% less than mined equivalents. Zero compromise on quality, beauty, or ethics.
        </p>

        {/* Billing toggle */}
        <div className="mt-8 inline-flex border border-neutral-700 relative z-10">
          <button onClick={() => setBillingCycle("one-time")}
            className={`px-6 py-2.5 text-[12px] font-bold uppercase tracking-widest transition-colors ${billingCycle === "one-time" ? "bg-amber-500 text-neutral-950" : "text-neutral-400 hover:text-white"}`}>
            One-Time
          </button>
          <button onClick={() => setBillingCycle("layaway")}
            className={`px-6 py-2.5 text-[12px] font-bold uppercase tracking-widest transition-colors ${billingCycle === "layaway" ? "bg-amber-500 text-neutral-950" : "text-neutral-400 hover:text-white"}`}>
            3× Layaway
          </button>
        </div>
        {billingCycle === "layaway" && (
          <p className="text-[11px] text-amber-400 mt-2 tracking-wider relative z-10">Split into 3 interest-free payments</p>
        )}
      </section>

      {/* Plans */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((plan) => {
          const Icon = plan.icon;
          const displayPrice = billingCycle === "layaway" ? Math.ceil(plan.price / 3) : plan.price;
          
          // Determine link and button status based on user role
          let link = `/checkout?plan=${plan.id}`;
          let disabled = false;
          let buttonText = plan.ctaText;

          if (isLoggedIn && user?.role === "admin") {
            disabled = true;
            buttonText = "Admin Access Only";
          }

          return (
            <div key={plan.id} className={`flex flex-col border-2 ${plan.color} relative overflow-hidden`}>
              {plan.badge && (
                <div className="absolute top-4 right-4 bg-amber-500 text-neutral-950 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1">
                  {plan.badge}
                </div>
              )}
              {/* Header */}
              <div className={`${plan.headerBg} p-7`}>
                <Icon size={24} className={plan.headerText || "text-neutral-600"} />
                <h2 className={`text-xl font-luxury font-extrabold tracking-widest uppercase mt-3 mb-1 ${plan.headerText || "text-neutral-950"}`}>
                  {plan.name}
                </h2>
                <p className={`text-[12px] tracking-wide ${plan.headerText ? "text-neutral-400" : "text-neutral-500"}`}>
                  {plan.tagline}
                </p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className={`text-3xl font-bold ${plan.headerText || "text-neutral-950"}`}>
                    SGD ${displayPrice.toLocaleString()}
                  </span>
                  {billingCycle === "layaway" && (
                    <span className={`text-[12px] ${plan.headerText ? "text-neutral-400" : "text-neutral-500"}`}>×3 months</span>
                  )}
                  {plan.originalPrice && billingCycle === "one-time" && (
                    <span className="text-[13px] text-neutral-400 line-through">SGD ${plan.originalPrice.toLocaleString()}</span>
                  )}
                </div>
                {plan.originalPrice && billingCycle === "one-time" && (
                  <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">
                    Save SGD ${(plan.originalPrice - plan.price).toLocaleString()}
                  </span>
                )}
              </div>

              {/* Features */}
              <div className="flex-1 p-7 space-y-3.5">
                {plan.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 text-[13px] text-neutral-600 font-medium">
                    <FiCheck size={15} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="p-7 pt-0">
                {disabled ? (
                  <button disabled
                    className="w-full py-4 text-[12px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors bg-neutral-200 text-neutral-400 border border-neutral-300 cursor-not-allowed">
                    {buttonText}
                  </button>
                ) : (
                  <Link href={link}
                    className={`w-full py-4 text-[12px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${plan.id === "standard" ? "bg-neutral-950 text-white hover:bg-neutral-800" : "border-2 border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white"}`}>
                    {buttonText} <FiArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Value props */}
      <section className="bg-neutral-950 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-2xl font-luxury font-extrabold tracking-widest uppercase mb-3">WHY DIAGEMLAB PRICES ARE DIFFERENT</h2>
          <div className="w-12 h-0.5 bg-amber-500 mx-auto" />
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { title: "60–80% Less Than Mined", desc: "Lab-grown diamonds skip the mining supply chain, passing the savings directly to you — with no quality trade-off." },
            { title: "Fully Certified Quality", desc: "Every stone carries an IGI or GIA equivalent grading report with verified cut, color, clarity, and carat weight." },
            { title: "Lifetime Craftsmanship", desc: "Our pieces are built to last generations. We back our craftsmanship with warranties up to a lifetime on Premium tier." },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-white/10 p-6 bg-white/5">
              <h3 className="text-amber-400 font-luxury font-bold tracking-widest text-[13px] uppercase mb-3">{title}</h3>
              <p className="text-[12px] text-neutral-400 leading-relaxed font-medium">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick-buy popular items */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-16">
        <div className="text-center mb-10">
          <span className="text-[11px] tracking-[0.25em] text-neutral-400 font-bold uppercase block mb-2">Ready to Buy</span>
          <h2 className="text-2xl font-luxury font-extrabold tracking-widest uppercase text-neutral-900">SHOP POPULAR PIECES</h2>
          <div className="w-10 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {QUICK_ITEMS.map((item) => (
            <div key={item.id} className="group bg-neutral-50 border border-neutral-100 hover:border-neutral-300 transition-all p-4 flex flex-col">
              <Link href={`/product/${item.id}`} className="h-[200px] overflow-hidden mb-3 flex items-center justify-center">
                <img src={item.image} alt={item.name} className="object-contain w-full h-full p-3 transition-transform duration-500 group-hover:scale-105" />
              </Link>
              <Link href={`/product/${item.id}`}>
                <h3 className="text-[12px] font-luxury font-bold uppercase tracking-wider text-neutral-950 hover:text-amber-600 transition-colors line-clamp-1 mb-1">{item.name}</h3>
              </Link>
              <p className="text-[13px] font-bold text-neutral-950 mb-3">SGD ${item.price.toLocaleString()}</p>
              <button onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
                className="w-full bg-neutral-950 text-white text-[10px] uppercase tracking-widest font-bold py-3 hover:bg-neutral-800 transition-colors mt-auto cursor-pointer">
                Add to Bag
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-neutral-50 py-16 px-4 border-t border-neutral-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-luxury font-extrabold tracking-widest uppercase text-neutral-900 text-center mb-10">PRICING FAQ</h2>
          <div className="space-y-4">
            {[
              { q: "Are lab-grown diamonds real diamonds?", a: "Yes. Lab-grown diamonds are physically, chemically, and optically identical to earth-mined diamonds. They share the same crystal lattice structure, hardness (10 on Mohs scale), and refractive index." },
              { q: "Why are they priced lower than mined diamonds?", a: "Lab-grown diamonds bypass the extensive mining supply chain — no excavation, transport, or geopolitical premiums. The savings are passed directly to customers without sacrificing quality." },
              { q: "Is layaway available on all items?", a: "Yes. All purchases can be split into 3 equal interest-free monthly payments through Atome or Hoolah. No hidden fees, no interest." },
              { q: "What certifications do your diamonds come with?", a: "All our diamonds come with IGI (International Gemological Institute) certification, detailing the 4Cs: Cut, Color, Clarity, and Carat weight." },
            ].map(({ q, a }) => (
              <details key={q} className="group bg-white border border-neutral-200 cursor-pointer">
                <summary className="flex items-center justify-between px-6 py-4 text-[13px] font-bold text-neutral-900 uppercase tracking-wider list-none">
                  {q}
                  <span className="text-neutral-400 group-open:rotate-45 transition-transform text-xl font-light ml-4 flex-shrink-0">+</span>
                </summary>
                <p className="px-6 pb-5 text-[13px] text-neutral-600 leading-relaxed font-medium border-t border-neutral-100 pt-4">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
