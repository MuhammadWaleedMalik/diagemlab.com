"use client";

import React, { useState, useEffect } from "react";

interface SiteConfig {
  contactEmail: string;
  phone: string;
  address: string;
}

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [config, setConfig] = useState<SiteConfig>({
    contactEmail: "concierge@diagemlab.com",
    phone: "+65 1234 5678",
    address: "Diagemlab Co. Limited\n10 Collyer Quay, Ocean Financial Centre\nSingapore 049315",
  });

  // Fetch site configuration dynamically on mount
  useEffect(() => {
    async function fetchConfig() {
      try {
        const res = await fetch("/api/admin/config");
        if (res.ok) {
          const data = await res.json();
          if (data.config) {
            setConfig({
              contactEmail: data.config.contactEmail,
              phone: data.config.phone,
              address: data.config.address,
            });
          }
        }
      } catch (err) {
        console.error("Failed to load dynamic site config", err);
      }
    }
    fetchConfig();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "General Inquiry", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col font-sans bg-white pb-20">
      {/* Title */}
      <section className="bg-neutral-50 py-20 px-4 sm:px-8 border-b border-neutral-100 text-center space-y-4">
        <span className="text-[11px] tracking-[0.25em] text-neutral-400 font-bold uppercase block">
          Support Services
        </span>
        <h1 className="text-3xl sm:text-5xl font-luxury font-extrabold tracking-widest text-neutral-900 uppercase">
          CONTACT US
        </h1>
        <p className="text-[13px] text-neutral-500 font-medium tracking-widest max-w-md mx-auto uppercase">
          OUR GLOBAL CARE TEAM IS HERE TO HELP
        </p>
      </section>

      {/* Grid: Details & Form */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Column: Details */}
        <div className="space-y-10 text-[13px] font-medium tracking-wider text-neutral-600">
          <div className="space-y-4">
            <h2 className="text-[16px] font-luxury font-bold tracking-widest text-neutral-900 uppercase">
              CLIENT SERVICES
            </h2>
            <p className="leading-relaxed">
              Have questions about ring sizing, diamond certifications, custom designs, or shipping details? Our dedicated team is available to guide you.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-neutral-900 font-bold uppercase text-[12px] tracking-wider">EMAIL SUPPORT</h3>
            <p className="text-[14px] text-neutral-900 font-bold">{config.contactEmail}</p>
            <p className="text-[11px] text-neutral-400">We respond to all emails within 24 business hours.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-neutral-900 font-bold uppercase text-[12px] tracking-wider">TELEPHONE</h3>
            <p className="text-[14px] text-neutral-900 font-bold">{config.phone}</p>
            <p className="text-[11px] text-neutral-400">Monday – Friday: 9:00 AM – 6:00 PM (SGT)</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-neutral-900 font-bold uppercase text-[12px] tracking-wider">DIAGEMLAB HQ</h3>
            <p className="leading-relaxed text-neutral-900 font-semibold whitespace-pre-line">
              {config.address}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-neutral-900 font-bold uppercase text-[12px] tracking-wider">HOURS OF OPERATION</h3>
            <p className="leading-relaxed">
              Monday – Friday: 9:00 AM – 6:00 PM (SGT)<br />
              Saturday – Sunday: Closed
            </p>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="border border-neutral-100 p-8 bg-[#FCFCFC]">
          <h2 className="text-[15px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-3 mb-6">
            SEND US A MESSAGE
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="name" className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border border-neutral-300 px-4 py-3 text-[12px] tracking-wider outline-none bg-white focus:border-neutral-900 transition-colors"
                placeholder="ENTER YOUR FULL NAME"
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <label htmlFor="email" className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border border-neutral-300 px-4 py-3 text-[12px] tracking-wider outline-none bg-white focus:border-neutral-900 transition-colors"
                placeholder="ENTER YOUR EMAIL ADDRESS"
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <label htmlFor="subject" className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Subject
              </label>
              <select
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="border border-neutral-300 bg-white px-4 py-3 text-[12px] uppercase tracking-wider font-semibold outline-none focus:border-neutral-900"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Sizing Help">Sizing Assistance</option>
                <option value="Custom Jewelry Order">Custom Jewelry Commission</option>
                <option value="Shipping / Return">Shipping & Returns Support</option>
              </select>
            </div>

            <div className="flex flex-col space-y-1.5">
              <label htmlFor="message" className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Your Message
              </label>
              <textarea
                id="message"
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="border border-neutral-300 px-4 py-3 text-[12px] tracking-wider outline-none bg-white focus:border-neutral-900 transition-colors resize-none"
                placeholder="WRITE YOUR MESSAGE HERE"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-neutral-950 hover:bg-neutral-800 text-white text-[11px] uppercase tracking-widest font-bold py-4 transition-colors tracking-[0.2em] rounded-none cursor-pointer"
            >
              SEND MESSAGE
            </button>

            {submitted && (
              <p className="text-[12px] text-accent-green font-bold tracking-wider text-center animate-pulse pt-2">
                Thank you! Your message has been sent successfully.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
