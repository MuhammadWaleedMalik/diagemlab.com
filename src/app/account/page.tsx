"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiPackage, FiHeart, FiSettings, FiLogOut, FiChevronRight, FiShoppingBag, FiAward, FiBookOpen, FiActivity } from "react-icons/fi";
import { useUser } from "@/context/UserContext";
import { useCart } from "@/context/CartContext";

export default function AccountPage() {
  const { user, isLoggedIn, logout } = useUser();
  const { addToCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) return null;

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const statusColor: Record<string, string> = {
    Processing: "bg-amber-100 text-amber-700",
    Shipped: "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-neutral-50 font-sans pb-20">
      {/* Banner */}
      <section className="bg-neutral-950 text-white py-16 text-center px-4">
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-3">My Account</span>
        <h1 className="text-3xl font-luxury font-extrabold tracking-widest uppercase">
          Welcome, {user?.name}
        </h1>
        <p className="text-[12px] text-neutral-400 mt-2 tracking-wider">{user?.email}</p>
        
        {/* Dynamic role banner for admins */}
        {user?.role === "admin" && (
          <div className="mt-4 inline-block bg-amber-500 text-neutral-950 text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-none">
            ADMINISTRATOR ACCESS GRANTED
          </div>
        )}
      </section>

      <div className="max-w-5xl mx-auto w-full px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Sidebar Navigation */}
        <aside className="md:col-span-1 space-y-2">
          {user?.role === "admin" && (
            <Link href="/admin/dashboard"
              className="flex items-center justify-between px-5 py-4 bg-amber-500 border border-amber-600 text-[13px] font-bold uppercase tracking-wider text-neutral-950 hover:bg-amber-400 shadow-sm transition-all group">
              <div className="flex items-center gap-3">
                <FiSettings size={17} className="text-neutral-950" />
                Admin Dashboard
              </div>
              <FiChevronRight size={15} className="text-neutral-950" />
            </Link>
          )}

          {[
            { icon: FiPackage, label: "Orders", href: "#orders" },
            { icon: FiHeart, label: "Wishlist", href: "/wishlist" },
            { icon: FiShoppingBag, label: "Shop", href: "/shop" },
            { icon: FiSettings, label: "Settings", href: "#settings" },
          ].map(({ icon: Icon, label, href }) => (
            <Link key={label} href={href}
              className="flex items-center justify-between px-5 py-4 bg-white border border-neutral-100 text-[13px] font-bold uppercase tracking-wider text-neutral-800 hover:border-neutral-900 hover:text-neutral-950 transition-all group">
              <div className="flex items-center gap-3">
                <Icon size={17} className="text-neutral-400 group-hover:text-neutral-900 transition-colors" />
                {label}
              </div>
              <FiChevronRight size={15} className="text-neutral-300 group-hover:text-neutral-900 transition-colors" />
            </Link>
          ))}
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-5 py-4 bg-white border border-neutral-100 text-[13px] font-bold uppercase tracking-wider text-red-500 hover:border-red-300 hover:bg-red-50 transition-all cursor-pointer">
            <FiLogOut size={17} /> Sign Out
          </button>
        </aside>

        {/* Account Details & Plan status */}
        <div className="md:col-span-2 space-y-6" id="orders">
          
          {/* Active Pricing Plan Card */}
          <div className="bg-white border border-neutral-100 p-6 shadow-sm">
            <h2 className="text-[13px] font-bold uppercase tracking-widest text-neutral-950 border-b border-neutral-100 pb-3 mb-4 flex items-center gap-2">
              <FiActivity className="text-amber-500" /> Subscription & Pricing Tier
            </h2>

            {user?.plan && user.plan !== "none" ? (
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-neutral-50 p-4 border border-neutral-100">
                <div>
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Current tier</span>
                  <h3 className="text-lg font-luxury font-bold uppercase tracking-widest text-neutral-950 mt-0.5">
                    {user.plan} package
                  </h3>
                  <p className="text-[11px] text-neutral-500 mt-1">
                    {user.plan === "basic" && "Basic level support & essentials jewelry pieces."}
                    {user.plan === "standard" && "Standard collection signature tier jewelry access."}
                    {user.plan === "premium" && "Premium bespoke customized presentation and cleansing."}
                  </p>
                </div>
                <div className="flex flex-col sm:items-end gap-1.5">
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full ${
                    user.planStatus === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {user.planStatus === "active" ? "ACTIVE" : "TEMPORARILY SUSPENDED"}
                  </span>
                  {user.planStatus === "suspended" && (
                    <span className="text-[10px] text-red-400 italic">Please contact support.</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-neutral-50 p-5 border border-neutral-100 text-center space-y-3">
                <p className="text-[12px] text-neutral-500 font-medium">You are not subscribed to any premium plan package.</p>
                <Link href="/pricing"
                  className="inline-block bg-neutral-950 text-white text-[11px] uppercase tracking-widest font-bold px-6 py-2.5 hover:bg-neutral-800 transition-colors">
                  Explore Pricing tiers →
                </Link>
              </div>
            )}
          </div>

          <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-3 pt-2">
            Order History
          </h2>

          <div className="bg-white border border-neutral-100 p-8 text-center space-y-4">
            <FiPackage size={40} className="text-neutral-200 mx-auto" />
            <p className="text-[14px] text-neutral-500 font-medium">No order history available on this account.</p>
            <Link href="/shop"
              className="inline-block bg-neutral-950 text-white text-[11px] uppercase tracking-widest font-bold px-8 py-3 hover:bg-neutral-800 transition-colors">
              Start Shopping
            </Link>
          </div>

          {/* Account Profile details */}
          <div id="settings" className="pt-6">
            <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-3 mb-5">
              Account Details
            </h2>
            <div className="bg-white border border-neutral-100 p-6 space-y-5 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Username</label>
                  <p className="text-[13px] font-bold text-neutral-900 bg-neutral-50 border border-neutral-200 px-3.5 py-3 tracking-wide">{user?.name}</p>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Email Address</label>
                  <p className="text-[13px] font-bold text-neutral-900 bg-neutral-50 border border-neutral-200 px-3.5 py-3 tracking-wide">{user?.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-neutral-100 pt-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Full Name</label>
                  <p className="text-[13px] font-bold text-neutral-900 bg-neutral-50 border border-neutral-200 px-3.5 py-3 tracking-wide">{user?.fullName || "Not Specified"}</p>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Age</label>
                  <p className="text-[13px] font-bold text-neutral-900 bg-neutral-50 border border-neutral-200 px-3.5 py-3 tracking-wide">{user?.age || "Not Specified"}</p>
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-4 space-y-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Experience Detail</label>
                  <p className="text-[13px] font-bold text-neutral-900 bg-neutral-50 border border-neutral-200 px-3.5 py-3 tracking-wide">{user?.experience || "Not Specified"}</p>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Short Description / Bio</label>
                  <p className="text-[13px] font-bold text-neutral-900 bg-neutral-50 border border-neutral-200 px-3.5 py-3 tracking-wide whitespace-pre-line leading-relaxed">{user?.description || "No bio description provided."}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
