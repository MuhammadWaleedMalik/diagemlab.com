"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FiHeart, FiShare2, FiChevronDown, FiChevronUp, FiX, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { products, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState({
    details: true,
    science: false,
    shipping: false,
  });

  useEffect(() => {
    const found = products.find((p) => p.id === id);
    if (found) {
      setProduct(found);
      if (found.sizes?.length) setSelectedSize(found.sizes[0]);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center py-20 font-sans">
        <div className="w-10 h-10 border-4 border-neutral-900 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[12px] uppercase tracking-widest text-neutral-400 font-bold">Loading product…</p>
      </div>
    );
  }

  const recommended = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.images[0], size: selectedSize || undefined });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const handleWishlist = () => {
    toggleWishlist({ id: product.id, name: product.name, price: product.price, image: product.images[0], materials: product.materials });
  };

  const toggleAccordion = (k: "details" | "science" | "shipping") => {
    setAccordionOpen((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  return (
    <div className="w-full flex-1 flex flex-col font-sans bg-white pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-5 text-[11px] font-medium uppercase tracking-wider text-neutral-400 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-neutral-900 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-neutral-900 transition-colors">Shop</Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-neutral-900 transition-colors capitalize">{product.category}</Link>
        <span>/</span>
        <span className="text-neutral-700 truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* PDP Grid */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex md:flex-col order-2 md:order-1 gap-2.5 overflow-x-auto no-scrollbar">
            {product.images.map((img, idx) => (
              <button key={idx} onClick={() => setSelectedImageIdx(idx)}
                className={`relative w-16 h-20 md:w-20 md:h-24 bg-neutral-50 border flex-shrink-0 flex items-center justify-center p-1.5 transition-all ${idx === selectedImageIdx ? "border-neutral-900" : "border-neutral-200 hover:border-neutral-400"}`}>
                <img src={img} alt={`View ${idx + 1}`} className="object-contain w-full h-full" />
              </button>
            ))}
          </div>
          {/* Main image */}
          <div className="flex-1 order-1 md:order-2 bg-[#FAFAFA] border border-neutral-100 relative h-[420px] sm:h-[580px] overflow-hidden flex items-center justify-center group">
            <img src={product.images[selectedImageIdx]} alt={product.name}
              className="object-contain w-full h-full p-6 transition-transform duration-700 group-hover:scale-[1.03]" />
            {product.isSale && (
              <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1">Sale</span>
            )}
            {product.isNew && (
              <span className="absolute top-4 right-4 bg-neutral-950 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1">New</span>
            )}
          </div>
        </div>

        {/* Info Panel */}
        <div className="lg:col-span-5 flex flex-col space-y-5 lg:sticky lg:top-24 self-start">
          {/* Material + Actions */}
          <div className="flex justify-between items-center text-[11px] tracking-widest font-bold text-neutral-400 uppercase">
            <span>{product.materials}</span>
            <div className="flex items-center gap-4">
              <button onClick={handleWishlist}
                className={`flex items-center gap-1.5 transition-colors ${wishlisted ? "text-red-500" : "text-neutral-600 hover:text-red-400"}`}>
                <FiHeart size={16} className={wishlisted ? "fill-red-500" : ""} />
                <span className="hidden sm:inline text-[10px]">{wishlisted ? "Saved" : "Save"}</span>
              </button>
              <button onClick={() => { navigator.clipboard.writeText(window.location.href); }}
                className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900 transition-colors">
                <FiShare2 size={15} />
                <span className="hidden sm:inline text-[10px]">Share</span>
              </button>
            </div>
          </div>

          {/* Title + Reviews */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-[28px] font-luxury font-extrabold tracking-widest uppercase text-neutral-900 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-2 text-[12px] text-neutral-500">
              <span className="text-amber-500 font-bold tracking-wider">{"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}</span>
              <span>·</span>
              <span>{product.reviewsCount} reviews</span>
            </div>
          </div>

          {/* Price */}
          <div className="border-b border-neutral-100 pb-5 space-y-2">
            <div className="flex items-baseline gap-3">
              {product.originalPrice ? (
                <>
                  <span className="text-2xl font-bold text-red-600">SGD ${product.price.toLocaleString()}</span>
                  <span className="text-neutral-400 line-through text-[15px]">SGD ${product.originalPrice.toLocaleString()}</span>
                  <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-0.5">
                    SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold text-neutral-950">SGD ${product.price.toLocaleString()}</span>
              )}
            </div>
            <p className="text-[11px] text-neutral-500">
              or 3 × <strong className="text-neutral-800">SGD ${(product.price / 3).toFixed(2)}</strong> interest-free with Atome
            </p>
          </div>

          {/* Description */}
          <p className="text-[13px] text-neutral-600 leading-relaxed font-medium tracking-wide">{product.description}</p>

          {/* Size selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[12px] font-bold uppercase tracking-widest text-neutral-800">
                <span>Size: {selectedSize}</span>
                <button onClick={() => setIsSizeGuideOpen(true)} className="text-neutral-400 hover:text-neutral-900 transition-colors underline underline-offset-2 text-[11px]">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button key={sz} onClick={() => setSelectedSize(sz)}
                    className={`border px-4 py-2.5 text-[12px] font-semibold tracking-wider transition-all ${selectedSize === sz ? "border-neutral-900 bg-neutral-950 text-white" : "border-neutral-200 text-neutral-700 hover:border-neutral-900"}`}>
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <button onClick={handleAddToCart}
            className={`w-full text-[12px] uppercase tracking-widest font-bold py-4 transition-all flex items-center justify-center gap-2 ${addedToCart ? "bg-green-600 text-white" : "bg-neutral-950 hover:bg-neutral-800 text-white"}`}>
            {addedToCart ? (
              <><FiShoppingBag size={14} /> Added to Bag!</>
            ) : (
              <><FiShoppingBag size={14} /> Add to Bag · SGD ${product.price.toLocaleString()}</>
            )}
          </button>

          {/* Wishlist */}
          <button onClick={handleWishlist}
            className={`w-full border text-[12px] uppercase tracking-widest font-bold py-3.5 transition-all flex items-center justify-center gap-2 ${wishlisted ? "border-red-400 text-red-500 hover:bg-red-50" : "border-neutral-300 text-neutral-700 hover:border-neutral-900 hover:text-neutral-900"}`}>
            <FiHeart size={14} className={wishlisted ? "fill-red-500" : ""} />
            {wishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          </button>

          {/* Accordions */}
          <div className="border-t border-neutral-100 pt-4 space-y-1">
            {([
              { key: "details" as const, title: "Product Specifications", content: (
                <ul className="pl-4 list-disc text-[12px] text-neutral-600 space-y-2 leading-relaxed tracking-wider font-medium">
                  {product.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )},
              { key: "science" as const, title: "Gemstone Origin & Lab Creation", content: (
                <p className="text-[12px] text-neutral-600 leading-relaxed tracking-wider font-medium">
                  Created using Chemical Vapor Deposition (CVD) in solar-powered partner labs. Molecularly identical to mined diamonds — same crystal lattice, same brilliance, zero mining impact. Every stone is independently certified.
                </p>
              )},
              { key: "shipping" as const, title: "Shipping & Returns", content: (
                <div className="text-[12px] text-neutral-600 leading-relaxed tracking-wider font-medium space-y-2">
                  <p>✦ Complimentary insured worldwide shipping on all orders</p>
                  <p>✦ Orders dispatched within 1–2 business days</p>
                  <p>✦ Free returns within 14 days, unworn in original packaging</p>
                  <p>✦ Custom & engraved items are final sale</p>
                </div>
              )},
            ]).map(({ key, title, content }) => (
              <div key={key} className="border-b border-neutral-100">
                <button onClick={() => toggleAccordion(key)}
                  className="w-full flex justify-between items-center text-[12px] tracking-widest font-luxury font-bold text-neutral-900 uppercase py-3.5 text-left">
                  <span>{title}</span>
                  {accordionOpen[key] ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                </button>
                {accordionOpen[key] && <div className="pb-4">{content}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended */}
      {recommended.length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 mt-20 border-t border-neutral-100 pt-14">
          <div className="flex justify-between items-center mb-10">
            <div>
              <span className="text-[10px] tracking-[0.25em] text-neutral-400 font-bold uppercase block mb-1">Complete the Look</span>
              <h2 className="text-xl font-luxury font-extrabold tracking-widest uppercase text-neutral-900">YOU MAY ALSO LIKE</h2>
            </div>
            <Link href={`/shop?category=${product.category}`}
              className="text-[11px] uppercase tracking-widest font-bold text-neutral-500 hover:text-neutral-900 transition-colors flex items-center gap-1">
              View All <FiArrowRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {recommended.map((prod) => (
              <div key={prod.id} className="group flex flex-col bg-[#FAFAFA] border border-neutral-100 hover:border-neutral-300 hover:shadow-md transition-all p-4">
                <Link href={`/product/${prod.id}`} className="h-[200px] mb-3 overflow-hidden flex items-center justify-center">
                  <img src={prod.images[0]} alt={prod.name} className="object-contain w-full h-full p-3 transition-transform duration-500 group-hover:scale-105" />
                </Link>
                <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">{prod.materials}</span>
                <Link href={`/product/${prod.id}`}>
                  <h3 className="text-[12px] font-luxury font-bold uppercase tracking-wider text-neutral-950 hover:text-amber-600 transition-colors line-clamp-1 mt-1 mb-2">{prod.name}</h3>
                </Link>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[13px] font-bold text-neutral-950">SGD ${prod.price.toLocaleString()}</span>
                  <button onClick={() => addToCart({ id: prod.id, name: prod.name, price: prod.price, image: prod.images[0] })}
                    className="text-[10px] tracking-widest font-bold uppercase border border-neutral-900 px-3 py-1.5 hover:bg-neutral-900 hover:text-white transition-all">
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {isSizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsSizeGuideOpen(false)} className="fixed inset-0 bg-black/50" />
          <div className="relative bg-white max-w-md w-full p-6 sm:p-8 shadow-2xl z-10 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-6">
              <h2 className="text-[15px] font-luxury font-bold tracking-widest text-neutral-950 uppercase">SIZE GUIDE</h2>
              <button onClick={() => setIsSizeGuideOpen(false)} className="text-neutral-500 hover:text-neutral-950 transition-colors">
                <FiX size={22} />
              </button>
            </div>
            <div className="space-y-5 text-[12px] text-neutral-600 font-medium leading-relaxed">
              <p>Measure the inner circumference of an existing ring or wrap a strip of paper around your finger and mark where it meets.</p>
              <table className="w-full text-center border-collapse border border-neutral-200 text-[11px]">
                <thead>
                  <tr className="bg-neutral-50 text-neutral-900 font-bold uppercase tracking-wider border-b border-neutral-200">
                    <th className="py-3 px-2 border-r border-neutral-200">US</th>
                    <th className="py-3 px-2 border-r border-neutral-200">EU</th>
                    <th className="py-3 px-2 border-r border-neutral-200">Circumference</th>
                    <th className="py-3 px-2">Diameter</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {[["5","49","49.3mm","15.7mm"],["6","51","51.9mm","16.5mm"],["7","54","54.4mm","17.3mm"],["8","57","57.0mm","18.2mm"],["9","60","59.5mm","19.0mm"],["10","62","62.1mm","19.8mm"]].map(([us,eu,circ,dia]) => (
                    <tr key={us}>
                      <td className="py-2.5 px-2 font-bold text-neutral-900 border-r border-neutral-200">{us}</td>
                      <td className="py-2.5 px-2 border-r border-neutral-200">{eu}</td>
                      <td className="py-2.5 px-2 border-r border-neutral-200">{circ}</td>
                      <td className="py-2.5 px-2">{dia}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="bg-amber-50 border border-amber-100 p-4 space-y-1.5">
                <p className="font-bold text-amber-900 text-[10px] uppercase tracking-wider">Tips</p>
                <p>• Measure at end of day when fingers are slightly larger</p>
                <p>• If between sizes, choose the larger size</p>
                <p>• Free one-time resize within 12 months of purchase</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
