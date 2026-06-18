"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheck } from "react-icons/fi";
import { useUser } from "@/context/UserContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoggedIn, user } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });

  useEffect(() => {
    if (isLoggedIn) {
      if (user?.role === "admin") {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/account");
      }
    }
  }, [isLoggedIn, user, router]);

  if (isLoggedIn) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const success = await login(form.email, form.password);
    setIsLoading(false);

    if (success) {
      // Dynamic routing based on role
      const lowerEmail = form.email.toLowerCase();
      const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
      if (lowerEmail === adminEmail) {
        router.push("/admin/dashboard");
      } else {
        router.push("/account");
      }
    } else {
      setError("Invalid email or password. Please verify your credentials.");
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-neutral-50 font-sans">
      {/* Banner */}
      <section className="bg-neutral-950 text-white py-16 text-center px-4">
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-3">Welcome Back</span>
        <h1 className="text-3xl sm:text-4xl font-luxury font-extrabold tracking-widest uppercase">
          SIGN IN
        </h1>
      </section>

      <div className="flex-1 flex items-start justify-center px-4 py-14">
        <div className="w-full max-w-md">

          {/* Form container */}
          <form onSubmit={handleSubmit} className="bg-white border border-neutral-100 p-8 space-y-5 shadow-sm">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Email Address</label>
              <div className="relative">
                <FiMail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Password</label>
              <div className="relative">
                <FiLock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input type={showPassword ? "text" : "password"} required value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wider" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 transition-colors">
                  {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 px-4 py-3 text-[12px] text-red-600 font-medium">
                {error}
              </div>
            )}

            <div className="bg-amber-50 border border-amber-200 px-4 py-3 text-[11px] text-amber-700 space-y-1">
              <div><strong>Admin:</strong> admin@gmail.com / admin@123456</div>
              <div>(Stored in .env and editable dynamically)</div>
            </div>

            <button type="submit" disabled={isLoading}
              className="w-full bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-400 text-white text-[12px] uppercase tracking-widest font-bold py-4 transition-colors flex items-center justify-center gap-2 cursor-pointer">
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Sign In <FiArrowRight size={14} /></>
              )}
            </button>

            <p className="text-center text-[12px] text-neutral-500">
              Don't have an account yet?{" "}
              <Link href="/signup" className="font-bold text-neutral-900 hover:underline">
                Create Account
              </Link>
            </p>
          </form>

          {/* Perks */}
          <div className="mt-8 bg-white border border-neutral-100 p-6 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 mb-3">Diagemlab Member Benefits</p>
            {["Track your orders & view purchase history", "Save pieces to your Wishlist", "Exclusive early access to new collections", "10% off your first order with DIAGEM10"].map((b, i) => (
              <div key={i} className="flex items-start gap-2.5 text-[12px] text-neutral-600 font-medium">
                <FiCheck size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
