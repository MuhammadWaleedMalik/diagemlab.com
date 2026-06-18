"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IoCloseOutline } from "react-icons/io5";
import { FiChevronRight, FiChevronLeft } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  name: string;
  href: string;
  color?: string;
  subItems?: { name: string; href: string }[];
}

const menuItems: MenuItem[] = [
  { name: "PET", href: "/shop?category=pet", color: "text-accent-green font-semibold" },
  {
    name: "JEWELRY",
    href: "/shop",
    subItems: [
      { name: "Shop All Jewelry", href: "/shop" },
      { name: "New Arrivals", href: "/shop?sort=newest" },
      { name: "Bestsellers", href: "/shop?sort=popular" },
      { name: "Design Lab Exclusive", href: "/shop?collection=design-lab" },
      { name: "Solid Gold Collection", href: "/shop?material=gold" },
      { name: "Lab-Grown Diamonds", href: "/shop?stone=diamond" },
    ],
  },
  {
    name: "EARRINGS",
    href: "/shop?category=earrings",
    subItems: [
      { name: "Shop All Earrings", href: "/shop?category=earrings" },
      { name: "Studs", href: "/shop?category=earrings&style=stud" },
      { name: "Hoops", href: "/shop?category=earrings&style=hoop" },
      { name: "Drops & Dangles", href: "/shop?category=earrings&style=drop" },
      { name: "Ear Cuffs", href: "/shop?category=earrings&style=cuff" },
    ],
  },
  {
    name: "RINGS",
    href: "/shop?category=rings",
    subItems: [
      { name: "Shop All Rings", href: "/shop?category=rings" },
      { name: "Solitaire Rings", href: "/shop?category=rings&style=solitaire" },
      { name: "Band Rings", href: "/shop?category=rings&style=band" },
      { name: "Stacking Rings", href: "/shop?category=rings&style=stacking" },
      { name: "Engagement Rings", href: "/shop?category=rings&style=engagement" },
    ],
  },
  {
    name: "NECKLACES",
    href: "/shop?category=necklaces",
    subItems: [
      { name: "Shop All Necklaces", href: "/shop?category=necklaces" },
      { name: "Pendants", href: "/shop?category=necklaces&style=pendant" },
      { name: "Chokers", href: "/shop?category=necklaces&style=choker" },
      { name: "Chain Necklaces", href: "/shop?category=necklaces&style=chain" },
    ],
  },
  {
    name: "BRACELETS",
    href: "/shop?category=bracelets",
    subItems: [
      { name: "Shop All Bracelets", href: "/shop?category=bracelets" },
      { name: "Bangles", href: "/shop?category=bracelets&style=bangle" },
      { name: "Chain Bracelets", href: "/shop?category=bracelets&style=chain" },
      { name: "Tennis Bracelets", href: "/shop?category=bracelets&style=tennis" },
    ],
  },
  {
    name: "PENDANTS",
    href: "/shop?category=pendants",
    subItems: [
      { name: "Shop All Pendants", href: "/shop?category=pendants" },
      { name: "Diamond Pendants", href: "/shop?category=pendants&stone=diamond" },
      { name: "Gold Pendants", href: "/shop?category=pendants&material=gold" },
    ],
  },
  { name: "PRICING", href: "/pricing" },
  { name: "FINAL SALE", href: "/shop?sale=true", color: "text-accent-red font-semibold" },
];

export default function DrawerMenu({ isOpen, onClose }: DrawerMenuProps) {
  const [activeSubMenu, setActiveSubMenu] = useState<MenuItem | null>(null);

  const handleItemClick = (item: MenuItem) => {
    if (item.subItems) {
      setActiveSubMenu(item);
    } else {
      onClose();
    }
  };

  const handleBack = () => {
    setActiveSubMenu(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
            className="fixed top-0 left-0 bottom-0 w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col font-sans"
          >
            {/* Header */}
            <div className="flex justify-end p-6 border-b border-neutral-100">
              <button
                onClick={onClose}
                className="text-neutral-900 hover:text-neutral-500 transition-colors p-1"
                aria-label="Close menu"
              >
                <IoCloseOutline size={28} />
              </button>
            </div>

            {/* Menu Content Area with sliding interaction */}
            <div className="flex-1 overflow-y-auto relative">
              <AnimatePresence mode="wait">
                {!activeSubMenu ? (
                  /* Main Categories Menu */
                  <motion.div
                    key="main-menu"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="p-6 flex flex-col space-y-6"
                  >
                    {menuItems.map((item, index) => (
                      <div key={index} className="border-b border-neutral-100 pb-4 last:border-0 last:pb-0">
                        {item.subItems ? (
                          <button
                            onClick={() => handleItemClick(item)}
                            className="w-full flex justify-between items-center text-left text-[16px] tracking-widest font-luxury hover:text-accent-gold transition-colors font-medium text-neutral-900"
                          >
                            <span>{item.name}</span>
                            <FiChevronRight size={18} className="text-neutral-400" />
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={onClose}
                            className={`block text-[16px] tracking-widest font-luxury hover:opacity-80 transition-opacity ${
                              item.color || "text-neutral-900"
                            }`}
                          >
                            {item.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  /* Sub Menu sliding in */
                  <motion.div
                    key="submenu"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="p-6 flex flex-col"
                  >
                    {/* Back Button */}
                    <button
                      onClick={handleBack}
                      className="flex items-center text-neutral-500 hover:text-neutral-900 transition-colors mb-8 text-[13px] tracking-wider uppercase"
                    >
                      <FiChevronLeft size={16} className="mr-1" />
                      Back to Menu
                    </button>

                    {/* Submenu Title */}
                    <h3 className="text-xl font-bold font-luxury tracking-widest text-neutral-900 border-b border-neutral-200 pb-4 mb-6">
                      {activeSubMenu.name}
                    </h3>

                    {/* Submenu Links */}
                    <div className="flex flex-col space-y-5">
                      {activeSubMenu.subItems?.map((subItem, index) => (
                        <Link
                          key={index}
                          href={subItem.href}
                          onClick={onClose}
                          className="text-[14px] text-neutral-600 hover:text-accent-gold tracking-widest transition-colors font-medium border-b border-neutral-50 pb-2"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Optional Footer inside menu */}
            <div className="p-6 bg-neutral-50 border-t border-neutral-100 flex flex-col space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Link href="/aboutus" onClick={onClose}
                    className="text-[12px] uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors font-semibold">
                    Our Story
                  </Link>
                  <Link href="/contactus" onClick={onClose}
                    className="text-[12px] uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors font-semibold">
                    Contact Us
                  </Link>
                </div>
                <div className="flex justify-between items-center">
                  <Link href="/wishlist" onClick={onClose}
                    className="text-[12px] uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors font-semibold">
                    My Wishlist
                  </Link>
                  <Link href="/login" onClick={onClose}
                    className="text-[12px] uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors font-semibold">
                    Account
                  </Link>
                </div>
                <Link href="/pricing" onClick={onClose}
                  className="block text-center text-[11px] uppercase tracking-widest font-bold text-amber-600 hover:text-amber-700 transition-colors border border-amber-200 py-2 hover:bg-amber-50">
                  View Pricing Plans →
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}