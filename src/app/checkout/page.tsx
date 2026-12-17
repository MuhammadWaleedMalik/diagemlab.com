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
  

  // Formatting helper for Expiry (MM/YY)
  

  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey }),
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
                <p role="note">Demo checkout. No payment will be charged.</p>
                <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-400 text-white text-[12px] uppercase tracking-widest font-bold py-4 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >Confirm demo checkout</button>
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
