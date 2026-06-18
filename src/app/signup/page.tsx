"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheck, FiBookOpen, FiFileText, FiAward } from "react-icons/fi";
import { useUser } from "@/context/UserContext";

export default function SignupPage() {
  const router = useRouter();
  const { register, isLoggedIn } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });

  useEffect(() => {
    if (isLoggedIn) {
      router.replace("/account");
    }
  }, [isLoggedIn, router]);

  if (isLoggedIn) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError("Please fill out all required fields (Name, Email, Password).");
      setIsLoading(false);
      return;
    }

    const success = await register({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      fullName: form.fullName.trim(),
      description: form.description.trim(),
      experience: form.experience.trim(),
      age: form.age ? Number(form.age) : undefined,
    });

    setIsLoading(false);
    if (success) {
      router.push("/account");
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-neutral-50 font-sans">
      {/* Banner */}
      <section className="bg-neutral-950 text-white py-16 text-center px-4">
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-3">Join Diagemlab</span>
        <h1 className="text-3xl sm:text-4xl font-luxury font-extrabold tracking-widest uppercase">
          CREATE ACCOUNT
        </h1>
        <p className="text-[12px] text-neutral-400 mt-2 tracking-wider">Experience the future of conscious luxury jewelry</p>
      </section>

      <div className="flex-1 flex items-start justify-center px-4 py-14">
        <div className="w-full max-w-xl">
          <form onSubmit={handleSubmit} className="bg-white border border-neutral-100 p-8 space-y-6 shadow-sm">
            <h2 className="text-[13px] font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-100 pb-3 mb-2">
              Profile Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Username *</label>
                <div className="relative">
                  <FiUser size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. johndoe"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Full Name</label>
                <div className="relative">
                  <FiFileText size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Email Address *</label>
                <div className="relative">
                  <FiMail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Password *</label>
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
            </div>

            <h2 className="text-[13px] font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-100 pb-3 mb-2 pt-2">
              Bio & Experience Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Experience</label>
                <div className="relative">
                  <FiAward size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="text" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    placeholder="e.g. 5 Years in Design"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Age</label>
                <div className="relative">
                  <FiBookOpen size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="number" min="0" max="120" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })}
                    placeholder="Your Age"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Description / Bio</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Tell us about your style preferences, diamond details you like..."
                rows={3}
                className="w-full px-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide resize-none" />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 px-4 py-3 text-[12px] text-red-600 font-medium">
                {error}
              </div>
            )}

            <button type="submit" disabled={isLoading}
              className="w-full bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-400 text-white text-[12px] uppercase tracking-widest font-bold py-4 transition-colors flex items-center justify-center gap-2 cursor-pointer">
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Create Account <FiArrowRight size={14} /></>
              )}
            </button>

            <p className="text-center text-[12px] text-neutral-500">
              Already have an account?{" "}
              <Link href="/login" className="font-bold text-neutral-900 hover:underline">
                Sign In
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
