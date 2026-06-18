"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function AboutUs() {
  return (
    <div className="w-full flex-1 flex flex-col font-sans bg-white pb-20">
      {/* Title section */}
      <section className="bg-neutral-50 py-20 px-4 sm:px-8 border-b border-neutral-100 text-center space-y-4">
        <span className="text-[11px] tracking-[0.25em] text-neutral-400 font-bold uppercase block">
          Behind the Brand
        </span>
        <h1 className="text-3xl sm:text-5xl font-luxury font-extrabold tracking-widest text-neutral-900 uppercase">
          OUR STORY
        </h1>
        <p className="text-[13px] text-neutral-500 font-medium tracking-widest max-w-md mx-auto uppercase">
          DIAGEMLAB • CONSCIOUS LUXURY FOR A BETTER FUTURE
        </p>
      </section>

      {/* Brand Vision details */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-16 space-y-12">
        <div className="space-y-6 text-center">
          <h2 className="text-xl sm:text-2xl font-luxury font-bold tracking-widest text-neutral-900 uppercase">
            A New Era of Brilliance
          </h2>
          <p className="text-[14px] text-neutral-600 leading-relaxed font-medium tracking-wide">
            Founded with the belief that luxury should not compromise the earth, Diagemlab sits at the intersection of high science and classic design. We curate the finest lab-grown diamonds and gemstones, providing beautiful, molecularly perfect jewelry that is ethically sourced and 100% carbon-neutral.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
          <div className="space-y-4 border border-neutral-100 p-8 bg-[#FCFCFC]">
            <h3 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-2">
              THE SCIENCE OF DIAMONDS
            </h3>
            <p className="text-[13px] text-neutral-500 leading-relaxed font-medium">
              Natural diamonds are formed by carbon compression deep in the earth. In our partner laboratories, we replicate these exact heat and pressure dynamics. The resulting stones have the exact same crystalline structure, carbon purity, and light refraction index. They are physically, chemically, and optically identical to mined diamonds.
            </p>
          </div>

          <div className="space-y-4 border border-neutral-100 p-8 bg-[#FCFCFC]">
            <h3 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-2">
              CONSCIOUS COMMITMENT
            </h3>
            <p className="text-[13px] text-neutral-500 leading-relaxed font-medium">
              Our creation process requires zero mining. We bypass traditional ecological disruption, using renewable electricity (wind and solar) to power our diamond synthesis chambers. All settings are crafted from 100% recycled 18K gold and sterling silver, creating a closed-loop luxury environment.
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="pt-12 text-center space-y-6 border-t border-neutral-100">
          <h3 className="text-[16px] font-luxury font-bold tracking-widest text-neutral-900 uppercase">
            EXPLORE THE COLLECTION
          </h3>
          <p className="text-[13px] text-neutral-500 max-w-sm mx-auto font-medium">
            Discover the future of high jewelry. Explore stunning rings, necklaces, bracelets, and earrings.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-bold uppercase text-[12px] tracking-widest px-8 py-3.5 transition-all duration-300"
            >
              Shop All Jewelry
              <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
