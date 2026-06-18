"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

export interface Order {
  id: string;
  date: string;
  items: { name: string; price: number; quantity: number; image: string }[];
  total: number;
  status: "Processing" | "Shipped" | "Delivered";
}

export interface User {
  id: string;
  name: string;
  email: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: "user" | "admin";
  plan: "none" | "basic" | "standard" | "premium";
  planStatus: "active" | "suspended";
  avatar?: string;
  orders: Order[];
}

interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: {
    name: string;
    email: string;
    password: string;
    fullName?: string;
    description?: string;
    experience?: string;
    age?: number;
  }) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUserPlan: (plan: "none" | "basic" | "standard" | "premium", planStatus?: "active" | "suspended") => void;
  addOrder: (orderData: Omit<Order, "id" | "date" | "status">) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Sync user session on page load
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            // Keep local temporary orders if already cached in session
            const localOrders = localStorage.getItem(`orders_${data.user.id}`);
            const orders = localOrders ? JSON.parse(localOrders) : [];
            setUser({ ...data.user, orders });
          }
        }
      } catch (error) {
        console.error("Session sync failed:", error);
      } finally {
        setIsLoading(false);
      }
    }
    checkSession();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Login failed");
        return false;
      }

      const localOrders = localStorage.getItem(`orders_${data.user.id}`);
      const orders = localOrders ? JSON.parse(localOrders) : [];

      setUser({ ...data.user, orders });
      toast.success(`Welcome back, ${data.user.name}!`);
      return true;
    } catch (err) {
      toast.error("Failed to connect to authentication server.");
      return false;
    }
  };

  const register = async (userData: {
    name: string;
    email: string;
    password: string;
    fullName?: string;
    description?: string;
    experience?: string;
    age?: number;
  }): Promise<boolean> => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Registration failed");
        return false;
      }

      setUser({ ...data.user, orders: [] });
      toast.success("Account created successfully!");
      return true;
    } catch (err) {
      toast.error("Failed to connect to authentication server.");
      return false;
    }
  };

  const logout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) {
        setUser(null);
        toast.success("Signed out successfully.");
      } else {
        toast.error("Failed to clear session.");
      }
    } catch {
      toast.error("Network error during sign out.");
    }
  };

  const updateUserPlan = (plan: "none" | "basic" | "standard" | "premium", planStatus: "active" | "suspended" = "active") => {
    if (user) {
      setUser({ ...user, plan, planStatus });
    }
  };

  const addOrder = (orderData: Omit<Order, "id" | "date" | "status">) => {
    if (!user) return;
    const newOrder: Order = {
      ...orderData,
      id: `DG-${Date.now()}`,
      date: new Date().toLocaleDateString("en-SG", { year: "numeric", month: "long", day: "numeric" }),
      status: "Processing",
    };
    const updatedOrders = [newOrder, ...(user.orders || [])];
    localStorage.setItem(`orders_${user.id}`, JSON.stringify(updatedOrders));
    setUser({ ...user, orders: updatedOrders });
    toast.success("Order placed successfully!");
  };

  return (
    <UserContext.Provider value={{ user, isLoggedIn: !!user, isLoading, login, register, logout, updateUserPlan, addOrder }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
