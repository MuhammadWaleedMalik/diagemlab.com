"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { FiUsers, FiMail, FiPhone, FiMapPin, FiSettings, FiTrash2, FiToggleLeft, FiToggleRight, FiAward, FiArrowLeft, FiUser, FiInfo, FiLayers } from "react-icons/fi";
import toast from "react-hot-toast";

interface UserProfile {
  _id: string;
  name: string;
  email: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: "user" | "admin";
  plan: "none" | "basic" | "standard" | "premium";
  planStatus: "active" | "suspended";
  createdAt: string;
}

interface SiteConfig {
  contactEmail: string;
  phone: string;
  address: string;
  instagramUrl: string;
  facebookUrl: string;
  whatsappNumber: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const { user: currentUser, isLoggedIn, isLoading: isAuthLoading } = useUser();
  
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>({
    contactEmail: "",
    phone: "",
    address: "",
    instagramUrl: "",
    facebookUrl: "",
    whatsappNumber: "",
  });
  
  const [activeTab, setActiveTab] = useState<"users" | "settings">("users");
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Authenticate admin
  useEffect(() => {
    if (!isAuthLoading) {
      if (!isLoggedIn) {
        toast.error("Please login as administrator.");
        router.replace("/login");
      } else if (currentUser?.role !== "admin") {
        toast.error("Unauthorized access. Admin privileges required.");
        router.replace("/account");
      } else {
        fetchAdminData();
      }
    }
  }, [currentUser, isLoggedIn, isAuthLoading, router]);

  const fetchAdminData = async () => {
    setIsDataLoading(true);
    try {
      // 1. Fetch Users
      const usersRes = await fetch("/api/admin/users");
      const usersData = await usersRes.json();
      
      // 2. Fetch Config
      const configRes = await fetch("/api/admin/config");
      const configData = await configRes.json();

      if (usersRes.ok) setUsers(usersData.users || []);
      if (configRes.ok && configData.config) setSiteConfig(configData.config);
    } catch (err) {
      toast.error("Failed to load administration data.");
    } finally {
      setIsDataLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string, userEmail: string) => {
    const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
    if (userEmail.toLowerCase() === adminEmail) {
      toast.error("Cannot delete the main admin account!");
      return;
    }

    if (!confirm(`Are you sure you want to delete user ${userEmail}?`)) return;

    try {
      const res = await fetch(`/api/admin/users/${userId}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to delete user.");
        return;
      }

      toast.success("User deleted successfully.");
      setUsers(users.filter((u) => u._id !== userId));
    } catch {
      toast.error("Error communicating with server.");
    }
  };

  const handleUpdatePlan = async (userId: string, plan: string) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/plan`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to update package.");
        return;
      }

      toast.success(`Plan updated to ${plan.toUpperCase()} successfully.`);
      setUsers(users.map((u) => (u._id === userId ? { ...u, plan: data.user.plan } : u)));
    } catch {
      toast.error("Error communicating with server.");
    }
  };

  const handleTogglePlanStatus = async (userId: string, currentStatus: "active" | "suspended") => {
    const nextStatus = currentStatus === "active" ? "suspended" : "active";
    try {
      const res = await fetch(`/api/admin/users/${userId}/plan`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planStatus: nextStatus }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to toggle status.");
        return;
      }

      toast.success(
        nextStatus === "suspended"
          ? "Plan suspended/seized temporarily."
          : "Plan restored and activated."
      );
      setUsers(users.map((u) => (u._id === userId ? { ...u, planStatus: data.user.planStatus } : u)));
    } catch {
      toast.error("Error communicating with server.");
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingConfig(true);

    try {
      const res = await fetch("/api/admin/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteConfig),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to save configuration.");
        return;
      }

      toast.success("Website contact details updated successfully.");
    } catch {
      toast.error("Error communicating with server.");
    } finally {
      setIsSavingConfig(false);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isAuthLoading || isDataLoading) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center py-32 bg-neutral-50">
        <div className="w-9 h-9 border-4 border-neutral-950 border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-neutral-500">Loading Platform Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col bg-neutral-50 font-sans pb-24">
      {/* Banner */}
      <section className="bg-neutral-950 text-white py-16 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.08),_transparent_75%)] pointer-events-none" />
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-3">Management Console</span>
        <h1 className="text-3xl font-luxury font-extrabold tracking-widest uppercase">
          ADMIN DASHBOARD
        </h1>
        <p className="text-[12px] text-neutral-400 mt-2 tracking-wider">Welcome back, {currentUser?.name}</p>
      </section>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-8 mt-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-1 space-y-2">
          <button
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center gap-3 px-5 py-4 border text-[13px] font-bold uppercase tracking-wider transition-all ${
              activeTab === "users"
                ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
                : "bg-white text-neutral-800 border-neutral-100 hover:border-neutral-900"
            }`}
          >
            <FiUsers size={17} /> User Accounts
          </button>
          
          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center gap-3 px-5 py-4 border text-[13px] font-bold uppercase tracking-wider transition-all ${
              activeTab === "settings"
                ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
                : "bg-white text-neutral-800 border-neutral-100 hover:border-neutral-900"
            }`}
          >
            <FiSettings size={17} /> Website Settings
          </button>

          <Link
            href="/account"
            className="w-full flex items-center gap-3 px-5 py-4 bg-white border border-neutral-100 text-[13px] font-bold uppercase tracking-wider text-neutral-500 hover:border-neutral-900 hover:text-neutral-950 transition-all"
          >
            <FiArrowLeft size={17} /> View My Profile
          </Link>
        </aside>

        {/* Dashboard Main Content */}
        <main className="lg:col-span-3">
          
          {/* TAB 1: USER ACCOUNTS */}
          {activeTab === "users" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-3 gap-4">
                <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase flex items-center gap-2">
                  <FiUsers className="text-amber-500" /> Platform Registered Users ({users.length})
                </h2>
                
                {/* Search Bar */}
                <input
                  type="text"
                  placeholder="Search name, email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-2 border border-neutral-300 bg-white text-[12px] outline-none focus:border-neutral-900 transition-colors w-full sm:w-60 tracking-wider"
                />
              </div>

              {filteredUsers.length === 0 ? (
                <div className="bg-white border border-neutral-100 p-12 text-center text-neutral-400 font-medium text-[13px]">
                  No registered users found.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredUsers.map((profile) => {
                    const isMainAdmin = profile.email.toLowerCase() === (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
                    return (
                      <div key={profile._id} className="bg-white border border-neutral-100 p-6 shadow-sm space-y-4 relative overflow-hidden">
                        {isMainAdmin && (
                          <div className="absolute top-0 right-0 bg-amber-500 text-neutral-950 text-[9px] font-bold uppercase tracking-widest px-3 py-1">
                            Main Admin
                          </div>
                        )}
                        
                        {/* User Summary */}
                        <div className="flex flex-wrap justify-between items-start gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <FiUser className="text-neutral-400" size={15} />
                              <span className="text-[14px] font-bold text-neutral-950">{profile.name}</span>
                              <span className="text-[11px] text-neutral-400">@{profile.fullName || "no-fullname"}</span>
                            </div>
                            <p className="text-[12px] text-neutral-500 mt-1">{profile.email}</p>
                            
                            {/* Profile Bio Details */}
                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-neutral-400 font-medium">
                              {profile.age > 0 && <span>Age: {profile.age}</span>}
                              {profile.experience && <span>Exp: {profile.experience}</span>}
                              {profile.description && <span className="italic block mt-0.5">Bio: "{profile.description}"</span>}
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2">
                            {/* Plan Pill */}
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-neutral-400 font-bold uppercase tracking-wider">Package:</span>
                              <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 border ${
                                profile.plan === "premium"
                                  ? "border-amber-400 bg-amber-50 text-amber-700"
                                  : profile.plan === "standard"
                                  ? "border-neutral-900 bg-neutral-950 text-white"
                                  : profile.plan === "basic"
                                  ? "border-green-400 bg-green-50 text-green-700"
                                  : "border-neutral-200 bg-neutral-100 text-neutral-500"
                              }`}>
                                {profile.plan}
                              </span>
                              {profile.plan !== "none" && (
                                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                                  profile.planStatus === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                }`}>
                                  {profile.planStatus}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-neutral-400 font-medium">Joined: {new Date(profile.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        {/* Admin Controls */}
                        {!isMainAdmin && (
                          <div className="border-t border-neutral-100 pt-4 flex flex-wrap justify-between items-center gap-4 bg-neutral-50 -mx-6 -mb-6 p-4">
                            
                            {/* Change Package dropdown */}
                            <div className="flex items-center gap-2">
                              <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1">
                                <FiLayers /> Change Package:
                              </label>
                              <select
                                value={profile.plan}
                                onChange={(e) => handleUpdatePlan(profile._id, e.target.value)}
                                className="border border-neutral-300 bg-white px-2 py-1 text-[11px] outline-none focus:border-neutral-900 font-semibold text-neutral-700 cursor-pointer"
                              >
                                <option value="none">None (No Plan)</option>
                                <option value="basic">Basic (Essentials)</option>
                                <option value="standard">Standard (Signature)</option>
                                <option value="premium">Premium (Bespoke)</option>
                              </select>
                            </div>

                            {/* Plan Suspend/Seize & Delete controls */}
                            <div className="flex items-center gap-4">
                              {profile.plan !== "none" && (
                                <button
                                  onClick={() => handleTogglePlanStatus(profile._id, profile.planStatus)}
                                  className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                                    profile.planStatus === "active" ? "text-amber-600 hover:text-amber-800" : "text-green-600 hover:text-green-800"
                                  }`}
                                >
                                  {profile.planStatus === "active" ? (
                                    <>
                                      <FiToggleRight size={17} /> Suspend Plan
                                    </>
                                  ) : (
                                    <>
                                      <FiToggleLeft size={17} /> Restore Plan
                                    </>
                                  )}
                                </button>
                              )}

                              <button
                                onClick={() => handleDeleteUser(profile._id, profile.email)}
                                className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-red-500 hover:text-red-700 cursor-pointer transition-colors"
                              >
                                <FiTrash2 size={13} /> Delete User
                              </button>
                            </div>

                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SITE CONFIGURATION / SETTINGS */}
          {activeTab === "settings" && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-neutral-200 pb-3">
                <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase flex items-center gap-2">
                  <FiSettings className="text-amber-500" /> Website Main Contact Info
                </h2>
              </div>

              <form onSubmit={handleSaveConfig} className="bg-white border border-neutral-100 p-6 sm:p-8 space-y-5 shadow-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">
                      Main Support Email
                    </label>
                    <div className="relative">
                      <FiMail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="email"
                        required
                        value={siteConfig.contactEmail}
                        onChange={(e) => setSiteConfig({ ...siteConfig, contactEmail: e.target.value })}
                        placeholder="contact@diagemlab.com"
                        className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">
                      Contact Phone Number
                    </label>
                    <div className="relative">
                      <FiPhone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="text"
                        required
                        value={siteConfig.phone}
                        onChange={(e) => setSiteConfig({ ...siteConfig, phone: e.target.value })}
                        placeholder="+65 1234 5678"
                        className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">
                    Physical Store Address
                  </label>
                  <div className="relative">
                    <FiMapPin size={14} className="absolute left-3.5 top-5 text-neutral-400" />
                    <textarea
                      required
                      value={siteConfig.address}
                      onChange={(e) => setSiteConfig({ ...siteConfig, address: e.target.value })}
                      placeholder="Enter storefront address"
                      rows={2}
                      className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide resize-none"
                    />
                  </div>
                </div>

                <div className="border-t border-neutral-100 pt-5">
                  <h3 className="text-[12px] font-bold uppercase tracking-widest text-neutral-800 mb-4 flex items-center gap-1.5">
                    <FiInfo className="text-amber-500" /> Channels & Social Handles
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">
                        WhatsApp Number
                      </label>
                      <input
                        type="text"
                        value={siteConfig.whatsappNumber}
                        onChange={(e) => setSiteConfig({ ...siteConfig, whatsappNumber: e.target.value })}
                        placeholder="+6512345678"
                        className="w-full px-3.5 py-2.5 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={siteConfig.instagramUrl}
                        onChange={(e) => setSiteConfig({ ...siteConfig, instagramUrl: e.target.value })}
                        placeholder="https://instagram.com/handle"
                        className="w-full px-3.5 py-2.5 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">
                        Facebook URL
                      </label>
                      <input
                        type="url"
                        value={siteConfig.facebookUrl}
                        onChange={(e) => setSiteConfig({ ...siteConfig, facebookUrl: e.target.value })}
                        placeholder="https://facebook.com/page"
                        className="w-full px-3.5 py-2.5 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSavingConfig}
                    className="bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-400 text-white text-[12px] uppercase tracking-widest font-bold px-8 py-3.5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSavingConfig ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>Save Site Settings</>
                    )}
                  </button>
                </div>

              </form>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
