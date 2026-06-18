"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IoCloseOutline } from "react-icons/io5";
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight, FiTag, FiCheck, FiX } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import { motion, AnimatePresence } from "framer-motion";

const PROMO_CODES: Record<string, number> = {
  DIAGEM10: 0.10,
  SAVE15: 0.15,
  VIP20: 0.20,
};

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartSubtotal, clearCart } = useCart();
  const { user, isLoggedIn, addOrder } = useUser();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "checkout" | "success">("cart");
  const [isLoading, setIsLoading] = useState(false);

  // Checkout form state
  const [form, setForm] = useState({
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ")[1] || "",
    email: user?.email || "",
    address: "",
    city: "Singapore",
    zip: "",
    country: "Singapore",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const discountAmount = promoApplied ? cartSubtotal * promoApplied.discount : 0;
  const shippingCost = cartSubtotal >= 300 ? 0 : 15;
  const total = cartSubtotal - discountAmount + shippingCost;

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setPromoApplied({ code, discount: PROMO_CODES[code] });
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try DIAGEM10, SAVE15, or VIP20.");
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!form.firstName) errors.firstName = "Required";
    if (!form.lastName) errors.lastName = "Required";
    if (!form.email || !form.email.includes("@")) errors.email = "Valid email required";
    if (!form.address) errors.address = "Required";
    if (!form.zip) errors.zip = "Required";
    if (!form.cardNumber || form.cardNumber.replace(/\s/g, "").length !== 16) errors.cardNumber = "16-digit card required";
    if (!form.expiry) errors.expiry = "Required";
    if (!form.cvv || form.cvv.length < 3) errors.cvv = "3-digit CVV required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckout = async () => {
    if (!validateForm()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1800));

    if (isLoggedIn) {
      addOrder({
        items: cart.map((i) => ({ name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
        total,
      });
    }
    clearCart();
    setIsLoading(false);
    setCheckoutStep("success");
  };

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => {
      if (checkoutStep === "success") setCheckoutStep("cart");
    }, 400);
  };

  const formatCard = (val: string) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    return digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black z-[60] cursor-pointer"
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[500px] bg-white z-[60] shadow-2xl flex flex-col font-sans"
          >
            {/* ── HEADER ── */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                {checkoutStep === "checkout" && (
                  <button onClick={() => setCheckoutStep("cart")} className="text-neutral-500 hover:text-neutral-900 transition-colors">
                    <FiArrowRight size={18} className="rotate-180" />
                  </button>
                )}
                <h3 className="text-[14px] tracking-widest font-luxury font-bold text-neutral-900 uppercase">
                  {checkoutStep === "cart" && `Shopping Bag (${cart.reduce((s, i) => s + i.quantity, 0)})`}
                  {checkoutStep === "checkout" && "Secure Checkout"}
                  {checkoutStep === "success" && "Order Placed!"}
                </h3>
              </div>
              <button onClick={handleClose} className="text-neutral-900 hover:text-neutral-500 transition-colors p-1" aria-label="Close">
                <IoCloseOutline size={26} />
              </button>
            </div>

            {/* ── CART STEP ── */}
            {checkoutStep === "cart" && (
              <>
                <div className="flex-1 overflow-y-auto">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center gap-4 p-8 text-center">
                      <FiShoppingBag size={52} className="text-neutral-200" />
                      <p className="text-[14px] text-neutral-500 font-medium tracking-wider">Your bag is empty</p>
                      <p className="text-[12px] text-neutral-400 max-w-[200px]">Discover our collection of conscious luxury pieces</p>
                      <Link href="/shop" onClick={handleClose}
                        className="mt-2 bg-neutral-950 text-white text-[11px] uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-neutral-800 transition-colors flex items-center gap-2">
                        Shop Collection <FiArrowRight size={13} />
                      </Link>
                    </div>
                  ) : (
                    <div className="p-5 space-y-5">
                      {cart.map((item, idx) => (
                        <div key={`${item.id}-${item.size}-${idx}`} className="flex gap-4 pb-5 border-b border-neutral-100 last:border-0">
                          <Link href={`/product/${item.id}`} onClick={handleClose}
                            className="w-20 h-24 bg-neutral-50 border border-neutral-100 flex-shrink-0 overflow-hidden">
                            <img src={item.image} alt={item.name} className="object-contain w-full h-full p-2" />
                          </Link>
                          <div className="flex-1 flex flex-col justify-between min-w-0">
                            <div>
                              <div className="flex justify-between items-start gap-2">
                                <Link href={`/product/${item.id}`} onClick={handleClose}>
                                  <h4 className="text-[12px] font-luxury font-bold text-neutral-950 uppercase tracking-wider leading-snug hover:text-amber-600 transition-colors line-clamp-2">
                                    {item.name}
                                  </h4>
                                </Link>
                                <button onClick={() => removeFromCart(item.id, item.size)} className="text-neutral-300 hover:text-red-500 transition-colors flex-shrink-0 mt-0.5">
                                  <FiTrash2 size={14} />
                                </button>
                              </div>
                              {item.size && <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider">Size: {item.size}</p>}
                              {item.color && <p className="text-[10px] text-neutral-400 uppercase tracking-wider">Color: {item.color}</p>}
                            </div>
                            <div className="flex justify-between items-center mt-2">
                              <div className="flex items-center border border-neutral-200">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                                  className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 transition-colors">
                                  <FiMinus size={11} />
                                </button>
                                <span className="w-8 text-center text-[12px] font-bold text-neutral-900">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                                  className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 transition-colors">
                                  <FiPlus size={11} />
                                </button>
                              </div>
                              <span className="text-[13px] font-bold text-neutral-950">
                                SGD ${(item.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="border-t border-neutral-100 bg-neutral-50 p-5 space-y-4">
                    {/* Promo code */}
                    {!promoApplied ? (
                      <form onSubmit={handlePromoSubmit} className="flex gap-2">
                        <div className="flex-1 relative">
                          <FiTag size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                          <input type="text" placeholder="Promo code" value={promoCode}
                            onChange={(e) => { setPromoCode(e.target.value); setPromoError(""); }}
                            className="w-full pl-8 pr-3 py-2.5 text-[12px] border border-neutral-300 outline-none bg-white focus:border-neutral-900 transition-colors tracking-wider uppercase" />
                        </div>
                        <button type="submit" className="bg-neutral-950 text-white text-[11px] uppercase tracking-widest font-bold px-4 hover:bg-neutral-800 transition-colors">
                          Apply
                        </button>
                      </form>
                    ) : (
                      <div className="flex items-center justify-between bg-green-50 border border-green-200 px-4 py-2.5">
                        <div className="flex items-center gap-2 text-green-700 text-[12px] font-bold">
                          <FiCheck size={14} />
                          <span>{promoApplied.code} — {(promoApplied.discount * 100).toFixed(0)}% off applied</span>
                        </div>
                        <button onClick={() => { setPromoApplied(null); setPromoCode(""); }} className="text-green-600 hover:text-red-500 transition-colors">
                          <FiX size={14} />
                        </button>
                      </div>
                    )}
                    {promoError && <p className="text-[11px] text-red-500 font-medium">{promoError}</p>}

                    {/* Order summary */}
                    <div className="space-y-2 text-[13px]">
                      <div className="flex justify-between text-neutral-600">
                        <span>Subtotal</span>
                        <span className="font-semibold text-neutral-900">SGD ${cartSubtotal.toLocaleString()}</span>
                      </div>
                      {promoApplied && (
                        <div className="flex justify-between text-green-600 font-bold">
                          <span>Discount ({(promoApplied.discount * 100).toFixed(0)}%)</span>
                          <span>− SGD ${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-neutral-600">
                        <span>Shipping</span>
                        <span className={shippingCost === 0 ? "text-green-600 font-bold uppercase text-[11px]" : "font-semibold text-neutral-900"}>
                          {shippingCost === 0 ? "Free" : `SGD $${shippingCost}`}
                        </span>
                      </div>
                      {shippingCost > 0 && (
                        <p className="text-[10px] text-neutral-400">Free shipping on orders over SGD $300</p>
                      )}
                      <div className="border-t border-neutral-200 pt-3 flex justify-between text-[15px] font-bold text-neutral-950 uppercase tracking-wider">
                        <span>Total</span>
                        <span>SGD ${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <button onClick={() => setCheckoutStep("checkout")}
                      className="w-full bg-neutral-950 hover:bg-neutral-800 text-white text-[12px] uppercase tracking-widest font-bold py-4 transition-colors flex items-center justify-center gap-2">
                      Proceed to Checkout <FiArrowRight size={14} />
                    </button>
                    <p className="text-[10px] text-center text-neutral-400 tracking-wider">
                      🔒 Secure checkout — SSL encrypted & trusted
                    </p>
                  </div>
                )}
              </>
            )}

            {/* ── CHECKOUT STEP ── */}
            {checkoutStep === "checkout" && (
              <div className="flex-1 overflow-y-auto">
                <div className="p-5 space-y-6">
                  {/* Contact info */}
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 mb-3">Contact Information</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {(["firstName", "lastName"] as const).map((f) => (
                        <div key={f}>
                          <input type="text" placeholder={f === "firstName" ? "First Name" : "Last Name"}
                            value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                            className={`w-full border px-3 py-2.5 text-[12px] tracking-wide outline-none focus:border-neutral-900 transition-colors ${formErrors[f] ? "border-red-400" : "border-neutral-300"}`} />
                          {formErrors[f] && <p className="text-[10px] text-red-500 mt-1">{formErrors[f]}</p>}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3">
                      <input type="email" placeholder="Email Address" value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={`w-full border px-3 py-2.5 text-[12px] tracking-wide outline-none focus:border-neutral-900 transition-colors ${formErrors.email ? "border-red-400" : "border-neutral-300"}`} />
                      {formErrors.email && <p className="text-[10px] text-red-500 mt-1">{formErrors.email}</p>}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 mb-3">Shipping Address</h4>
                    <div className="space-y-3">
                      <div>
                        <input type="text" placeholder="Street Address" value={form.address}
                          onChange={(e) => setForm({ ...form, address: e.target.value })}
                          className={`w-full border px-3 py-2.5 text-[12px] tracking-wide outline-none focus:border-neutral-900 transition-colors ${formErrors.address ? "border-red-400" : "border-neutral-300"}`} />
                        {formErrors.address && <p className="text-[10px] text-red-500 mt-1">{formErrors.address}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="City" value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          className="w-full border border-neutral-300 px-3 py-2.5 text-[12px] tracking-wide outline-none focus:border-neutral-900 transition-colors" />
                        <div>
                          <input type="text" placeholder="Postal Code" value={form.zip}
                            onChange={(e) => setForm({ ...form, zip: e.target.value })}
                            className={`w-full border px-3 py-2.5 text-[12px] tracking-wide outline-none focus:border-neutral-900 transition-colors ${formErrors.zip ? "border-red-400" : "border-neutral-300"}`} />
                          {formErrors.zip && <p className="text-[10px] text-red-500 mt-1">{formErrors.zip}</p>}
                        </div>
                      </div>
                      <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full border border-neutral-300 px-3 py-2.5 text-[12px] tracking-wide outline-none focus:border-neutral-900 transition-colors bg-white">
                        {["Singapore", "United States", "United Kingdom", "Australia", "Japan", "Hong Kong", "Malaysia"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Payment */}
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 mb-3">Payment Details</h4>
                    <div className="space-y-3 border border-neutral-200 p-4 bg-neutral-50">
                      <div>
                        <input type="text" placeholder="Card Number (16 digits)" maxLength={19}
                          value={form.cardNumber} onChange={(e) => setForm({ ...form, cardNumber: formatCard(e.target.value) })}
                          className={`w-full border px-3 py-2.5 text-[12px] tracking-widest outline-none focus:border-neutral-900 transition-colors bg-white font-mono ${formErrors.cardNumber ? "border-red-400" : "border-neutral-300"}`} />
                        {formErrors.cardNumber && <p className="text-[10px] text-red-500 mt-1">{formErrors.cardNumber}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <input type="text" placeholder="MM/YY" maxLength={5}
                            value={form.expiry} onChange={(e) => setForm({ ...form, expiry: formatExpiry(e.target.value) })}
                            className={`w-full border px-3 py-2.5 text-[12px] tracking-widest outline-none focus:border-neutral-900 transition-colors bg-white font-mono ${formErrors.expiry ? "border-red-400" : "border-neutral-300"}`} />
                          {formErrors.expiry && <p className="text-[10px] text-red-500 mt-1">{formErrors.expiry}</p>}
                        </div>
                        <div>
                          <input type="text" placeholder="CVV" maxLength={4}
                            value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                            className={`w-full border px-3 py-2.5 text-[12px] tracking-widest outline-none focus:border-neutral-900 transition-colors bg-white font-mono ${formErrors.cvv ? "border-red-400" : "border-neutral-300"}`} />
                          {formErrors.cvv && <p className="text-[10px] text-red-500 mt-1">{formErrors.cvv}</p>}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order summary mini */}
                  <div className="border-t border-neutral-100 pt-4 space-y-2 text-[13px]">
                    {cart.map((item, i) => (
                      <div key={i} className="flex justify-between text-neutral-600">
                        <span className="truncate pr-2">{item.name} × {item.quantity}</span>
                        <span className="font-semibold text-neutral-900 flex-shrink-0">SGD ${(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                    {promoApplied && (
                      <div className="flex justify-between text-green-600 font-bold">
                        <span>Discount</span><span>− SGD ${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t border-neutral-200 pt-2 flex justify-between text-[15px] font-bold text-neutral-950">
                      <span>Total</span><span>SGD ${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 border-t border-neutral-100 bg-neutral-50">
                  <button onClick={handleCheckout} disabled={isLoading}
                    className="w-full bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-400 text-white text-[12px] uppercase tracking-widest font-bold py-4 transition-colors flex items-center justify-center gap-2">
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>Place Order — SGD ${total.toFixed(2)}</>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-neutral-400 mt-3 tracking-wider">
                    🔒 256-bit SSL encryption · Verified by Visa · Mastercard SecureCode
                  </p>
                </div>
              </div>
            )}

            {/* ── SUCCESS STEP ── */}
            {checkoutStep === "success" && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <FiCheck size={40} className="text-green-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-luxury font-bold tracking-widest text-neutral-900 uppercase">Order Confirmed!</h3>
                  <p className="text-[13px] text-neutral-500 font-medium leading-relaxed">
                    Thank you for your purchase. A confirmation has been sent to your email. Your future-forward jewelry is being prepared.
                  </p>
                </div>
                <div className="bg-neutral-50 border border-neutral-100 p-4 w-full text-left space-y-2">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-neutral-500">What's next?</p>
                  <p className="text-[12px] text-neutral-600">📦 Processing: 1–2 business days</p>
                  <p className="text-[12px] text-neutral-600">🚚 Delivery: 3–7 business days worldwide</p>
                  <p className="text-[12px] text-neutral-600">💎 Insured shipping with tracking</p>
                </div>
                {isLoggedIn && (
                  <Link href="/account" onClick={handleClose}
                    className="text-[12px] font-bold uppercase tracking-widest text-neutral-900 border-b border-neutral-900 hover:text-amber-600 hover:border-amber-600 transition-colors">
                    View Order History →
                  </Link>
                )}
                <button onClick={handleClose}
                  className="w-full bg-neutral-950 text-white text-[12px] uppercase tracking-widest font-bold py-4 hover:bg-neutral-800 transition-colors">
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
