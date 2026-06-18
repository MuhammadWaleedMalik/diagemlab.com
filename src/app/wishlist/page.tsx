"use client";

import React from "react";
import Link from "next/link";
import { FiHeart, FiTrash2, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="w-full flex-1 flex flex-col bg-white font-sans pb-20">
      <section className="bg-neutral-50 py-16 text-center px-4 border-b border-neutral-100">
        <span className="text-[11px] tracking-[0.3em] text-neutral-400 font-bold uppercase block mb-3">Saved Pieces</span>
        <h1 className="text-3xl sm:text-4xl font-luxury font-extrabold tracking-widest uppercase text-neutral-900">MY WISHLIST</h1>
        <p className="text-[12px] text-neutral-400 mt-2 tracking-wider">{wishlist.length} item{wishlist.length !== 1 ? "s" : ""} saved</p>
      </section>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-12">
        {wishlist.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center gap-6 text-center">
            <FiHeart size={56} className="text-neutral-200" />
            <div className="space-y-2">
              <p className="text-[16px] text-neutral-500 font-medium">Your wishlist is empty</p>
              <p className="text-[13px] text-neutral-400 max-w-xs">Save pieces you love by clicking the heart icon on any product.</p>
            </div>
            <Link href="/shop" className="bg-neutral-950 text-white text-[12px] uppercase tracking-widest font-bold px-8 py-4 hover:bg-neutral-800 transition-colors flex items-center gap-2">
              Explore Collection <FiArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlist.map((item) => (
                <div key={item.id} className="group flex flex-col bg-[#FCFCFC] border border-neutral-100 hover:border-neutral-300 hover:shadow-md transition-all duration-300 p-4">
                  <Link href={`/product/${item.id}`} className="relative h-[240px] bg-neutral-50 mb-4 overflow-hidden flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="object-contain w-full h-full p-4 transition-transform duration-500 group-hover:scale-105" />
                  </Link>
                  <div className="flex-1 space-y-1.5">
                    <span className="text-[10px] tracking-wider text-neutral-400 font-bold uppercase">{item.materials}</span>
                    <Link href={`/product/${item.id}`}>
                      <h3 className="text-[12px] font-luxury font-bold uppercase tracking-wider text-neutral-950 line-clamp-2 hover:text-amber-600 transition-colors">{item.name}</h3>
                    </Link>
                    <p className="text-[13px] font-bold text-neutral-950">SGD ${item.price.toLocaleString()}</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <button onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
                      className="w-full bg-neutral-950 text-white text-[11px] uppercase tracking-widest font-bold py-3 hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
                      <FiShoppingBag size={13} /> Add to Bag
                    </button>
                    <button onClick={() => removeFromWishlist(item.id)}
                      className="w-full border border-neutral-200 text-neutral-500 hover:border-red-300 hover:text-red-500 text-[11px] uppercase tracking-widest font-bold py-2.5 transition-colors flex items-center justify-center gap-2">
                      <FiTrash2 size={12} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-neutral-100 pt-8">
              <p className="text-[13px] text-neutral-500 font-medium">{wishlist.length} item{wishlist.length !== 1 ? "s" : ""} saved</p>
              <button onClick={() => wishlist.forEach((i) => addToCart({ id: i.id, name: i.name, price: i.price, image: i.image }))}
                className="bg-neutral-950 text-white text-[12px] uppercase tracking-widest font-bold px-8 py-4 hover:bg-neutral-800 transition-colors flex items-center gap-2">
                <FiShoppingBag size={14} /> Add All to Bag
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
