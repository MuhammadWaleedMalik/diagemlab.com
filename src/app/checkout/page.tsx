"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { FiCreditCard, FiLock, FiCheckCircle, FiShield, FiArrowRight } from "react-icons/fi";
import { useUser } from "@/context/UserContext";
import toast from "react-hot-toast";

const PLAN_DETAILS: Record<string, { name: string; price: number; desc: string }> = {
  basic: {
    name: "Basic Plan",
    price: 299,
    desc: "Begin your conscious jewelry journey with 1 lab-grown diamond piece.",
  },
  standard: {
    name: "Standard Plan",
    price: 999,
    desc: "Our signature tier. Full collection access, 18K recycled gold, IGI certified.",
  },
  premium: {
    name: "Premium Plan",
    price: 2500,
    desc: "Bespoke custom-crafted tier. Platinum settings, lifetime warranty, dedicated jeweler.",
  },
};

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isLoggedIn, isLoading, updateUserPlan } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const planKey = (searchParams.get("plan") || "basic").toLowerCase();
  const plan = PLAN_DETAILS[planKey] || PLAN_DETAILS.basic;

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      toast.error("Please login to proceed to checkout.");
      router.push(`/login?redirect=/checkout?plan=${planKey}`);
    }
  }, [isLoggedIn, isLoading, router, planKey]);

  if (isLoading || !isLoggedIn) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center py-20 bg-neutral-50">
        <div className="w-8 h-8 border-4 border-neutral-900 border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-[12px] font-bold uppercase tracking-wider text-neutral-500">Verifying session...</p>
      </div>
    );
  }

  // Formatting helper for Card Number (spaced groups of 4)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setForm({ ...form, cardNumber: parts.join(" ") });
    } else {
      setForm({ ...form, cardNumber: value });
    }
  };

  // Formatting helper for Expiry (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      setForm({ ...form, expiry: `${value.slice(0, 2)}/${value.slice(2)}` });
    } else {
      setForm({ ...form, expiry: value });
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setForm({ ...form, cvv: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.cardName.trim() || !form.cardNumber.trim() || !form.expiry.trim() || !form.cvv.trim()) {
      toast.error("Please fill out all card credentials.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: planKey,
          cardName: form.cardName.trim(),
          cardNumber: form.cardNumber.replace(/\s+/g, ""),
          expiry: form.expiry,
          amount: plan.price,
        }),
      });

      const data = await res.json();
      setIsSubmitting(false);

      if (!res.ok) {
        toast.error(data.error || "Checkout processing failed.");
        return;
      }

      // Update local state
      updateUserPlan(planKey as any, "active");
      toast.success("Checkout processed successfully! Package activated.");
      router.push("/account");
    } catch (err) {
      setIsSubmitting(false);
      toast.error("Failed to connect to billing server. Please try again.");
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-neutral-50 font-sans pb-20">
      {/* Banner */}
      <section className="bg-neutral-950 text-white py-14 text-center px-4">
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-3">Secure Checkout</span>
        <h1 className="text-3xl font-luxury font-extrabold tracking-widest uppercase">
          SECURE PAYMENTS
        </h1>
      </section>

      <div className="max-w-4xl mx-auto w-full px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Checkout Card Form */}
        <div className="md:col-span-3 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white border border-neutral-100 p-6 sm:p-8 space-y-5 shadow-sm">
            <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-100 pb-3 mb-2 flex items-center gap-2">
              <FiCreditCard className="text-amber-500" /> Enter Card Credentials
            </h2>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">Cardholder Name</label>
              <input
                type="text"
                required
                value={form.cardName}
                onChange={(e) => setForm({ ...form, cardName: e.target.value })}
                placeholder="JOHN DOE"
                className="w-full border border-neutral-300 px-3.5 py-3 text-[13px] uppercase tracking-wider outline-none focus:border-neutral-900 transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">Card Number</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={form.cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="0000 0000 0000 0000"
                  className="w-full border border-neutral-300 pl-3.5 pr-10 py-3 text-[13px] tracking-widest outline-none focus:border-neutral-900 transition-colors"
                />
                <FiLock className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">Expiry Date</label>
                <input
                  type="text"
                  required
                  value={form.expiry}
                  onChange={handleExpiryChange}
                  placeholder="MM/YY"
                  className="w-full border border-neutral-300 px-3.5 py-3 text-[13px] tracking-wider outline-none focus:border-neutral-900 transition-colors text-center"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">CVV / CVC</label>
                <input
                  type="password"
                  required
                  value={form.cvv}
                  onChange={handleCvvChange}
                  placeholder="•••"
                  className="w-full border border-neutral-300 px-3.5 py-3 text-[13px] tracking-widest outline-none focus:border-neutral-900 transition-colors text-center"
                />
              </div>
            </div>

            <div className="bg-neutral-50 border border-neutral-100 p-4 flex gap-3 text-[12px] text-neutral-600 font-medium leading-relaxed">
              <FiShield className="text-green-600 flex-shrink-0 mt-0.5" size={17} />
              <div>
                <span className="font-bold text-neutral-900">Sandbox Test Mode Enabled</span>
                <p className="mt-0.5 text-neutral-500">Card details are secure. We only store the last 4 digits for verification on our mock database.</p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-400 text-white text-[12px] uppercase tracking-widest font-bold py-4 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>PAY SGD ${plan.price.toLocaleString()} <FiArrowRight size={14} /></>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary Side */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border border-neutral-100 p-6 shadow-sm space-y-5">
            <h2 className="text-[13px] font-bold uppercase tracking-widest text-neutral-950 border-b border-neutral-100 pb-3 mb-1">
              Order Summary
            </h2>

            <div>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-[14px] font-luxury font-bold uppercase tracking-wider text-neutral-950">{plan.name}</span>
                <span className="text-[14px] font-bold text-neutral-950">SGD ${plan.price.toLocaleString()}</span>
              </div>
              <p className="text-[11px] text-neutral-500 font-medium leading-relaxed">{plan.desc}</p>
            </div>

            <div className="border-t border-neutral-100 pt-4 space-y-3">
              <div className="flex justify-between text-[13px] font-semibold text-neutral-500">
                <span>Subtotal</span>
                <span>SGD ${plan.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[13px] font-semibold text-neutral-500">
                <span>Taxes & Duties</span>
                <span className="text-green-600">INCLUDED</span>
              </div>
              <div className="border-t border-neutral-100 pt-3 flex justify-between items-baseline">
                <span className="text-[13px] font-bold uppercase tracking-wider text-neutral-950">Grand Total</span>
                <span className="text-lg font-bold text-neutral-950">SGD ${plan.price.toLocaleString()}</span>
              </div>
            </div>

            <div className="border-t border-neutral-50 pt-4 space-y-2.5">
              {["Secure SSL 256-bit encrypted checkout", "Transparent return policies", "Immediate activation upon submission"].map((prop, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] text-neutral-500 font-medium">
                  <FiCheckCircle className="text-green-500 flex-shrink-0" size={13} />
                  <span>{prop}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex flex-col justify-center items-center py-20 bg-neutral-50">
          <div className="w-8 h-8 border-4 border-neutral-900 border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-[12px] font-bold uppercase tracking-wider text-neutral-500">Loading checkout...</p>
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
