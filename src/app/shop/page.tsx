"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { FiSliders, FiGrid, FiList, FiX, FiCheck } from "react-icons/fi";
import { products, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  // Read URL params
  const initialCategory = searchParams.get("category") || "all";
  const initialMaterial = searchParams.get("material") || "all";
  const initialSort = searchParams.get("sort") || "featured";
  const initialSearch = searchParams.get("search") || "";
  const initialSale = searchParams.get("sale") === "true";

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState(initialMaterial);
  const [sortOption, setSortOption] = useState(initialSort);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [onlySale, setOnlySale] = useState(initialSale);

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Categories list
  const categoriesList = ["all", "rings", "earrings", "necklaces", "bracelets", "pendants", "pet"];
  const materialsList = ["all", "gold", "silver", "diamond", "emerald", "sapphire"];

  // Update states when searchParams change
  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    setSelectedMaterial(searchParams.get("material") || "all");
    setSortOption(searchParams.get("sort") || "featured");
    setSearchQuery(searchParams.get("search") || "");
    setOnlySale(searchParams.get("sale") === "true");
  }, [searchParams]);

  // Handle Filtering & Sorting Logic
  useEffect(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.materials.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Material filter
    if (selectedMaterial !== "all") {
      result = result.filter((p) =>
        p.materials.toLowerCase().includes(selectedMaterial.toLowerCase())
      );
    }

    // Sale filter
    if (onlySale) {
      result = result.filter((p) => p.isSale);
    }

    // Sorting logic
    if (sortOption === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "newest") {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortOption === "popular") {
      result.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    setFilteredProducts(result);
  }, [selectedCategory, selectedMaterial, sortOption, searchQuery, onlySale]);

  const updateURL = (params: { category?: string; material?: string; sort?: string; search?: string; sale?: boolean }) => {
    const nextParams = new URLSearchParams(searchParams.toString());

    if (params.category !== undefined) {
      if (params.category === "all") nextParams.delete("category");
      else nextParams.set("category", params.category);
    }
    if (params.material !== undefined) {
      if (params.material === "all") nextParams.delete("material");
      else nextParams.set("material", params.material);
    }
    if (params.sort !== undefined) {
      if (params.sort === "featured") nextParams.delete("sort");
      else nextParams.set("sort", params.sort);
    }
    if (params.search !== undefined) {
      if (params.search === "") nextParams.delete("search");
      else nextParams.set("search", params.search);
    }
    if (params.sale !== undefined) {
      if (!params.sale) nextParams.delete("sale");
      else nextParams.set("sale", "true");
    }

    router.push(`/shop?${nextParams.toString()}`);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    updateURL({ category });
  };

  const handleMaterialChange = (material: string) => {
    setSelectedMaterial(material);
    updateURL({ material });
  };

  const handleSortChange = (sort: string) => {
    setSortOption(sort);
    updateURL({ sort });
  };

  const handleClearFilters = () => {
    setSelectedCategory("all");
    setSelectedMaterial("all");
    setSortOption("featured");
    setSearchQuery("");
    setOnlySale(false);
    router.push("/shop");
  };

  return (
    <div className="w-full flex-1 flex flex-col font-sans">
      {/* Title Banner */}
      <section className="bg-neutral-50 py-12 px-4 sm:px-8 border-b border-neutral-100 text-center">
        <h1 className="text-3xl sm:text-4xl font-luxury font-extrabold tracking-widest text-neutral-900 uppercase">
          {searchQuery ? `SEARCH RESULTS FOR "${searchQuery}"` : onlySale ? "FINAL SALE" : selectedCategory !== "all" ? selectedCategory : "SHOP ALL JEWELRY"}
        </h1>
        <p className="text-[12px] text-neutral-500 font-medium tracking-widest mt-2 uppercase">
          DIAGEMLAB DESIGN LAB • {filteredProducts.length} PRODUCTS
        </p>
      </section>

      {/* Main Grid & Filters Content */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-10 flex flex-col lg:flex-row gap-10">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
          {/* Category Filter */}
          <div className="space-y-4">
            <h3 className="text-[12px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-2">
              Category
            </h3>
            <div className="flex flex-col space-y-2">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`text-[12px] text-left uppercase tracking-wider font-semibold py-1 hover:text-accent-gold transition-colors flex justify-between items-center ${
                    selectedCategory === cat ? "text-accent-gold font-bold" : "text-neutral-600"
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && <FiCheck size={12} />}
                </button>
              ))}
            </div>
          </div>

          {/* Material Filter */}
          <div className="space-y-4">
            <h3 className="text-[12px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-2">
              Gemstone & Metal
            </h3>
            <div className="flex flex-col space-y-2">
              {materialsList.map((mat) => (
                <button
                  key={mat}
                  onClick={() => handleMaterialChange(mat)}
                  className={`text-[12px] text-left uppercase tracking-wider font-semibold py-1 hover:text-accent-gold transition-colors flex justify-between items-center ${
                    selectedMaterial === mat ? "text-accent-gold font-bold" : "text-neutral-600"
                  }`}
                >
                  <span>{mat}</span>
                  {selectedMaterial === mat && <FiCheck size={12} />}
                </button>
              ))}
            </div>
          </div>

          {/* Sale Filter Toggle */}
          <div className="space-y-4 pt-2">
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlySale}
                onChange={(e) => {
                  setOnlySale(e.target.checked);
                  updateURL({ sale: e.target.checked });
                }}
                className="w-4 h-4 border border-neutral-300 accent-neutral-950"
              />
              <span className="text-[12px] uppercase font-bold tracking-widest text-accent-red">
                Only Sale Items
              </span>
            </label>
          </div>

          {/* Clear Filters */}
          <button
            onClick={handleClearFilters}
            className="w-full text-center border border-neutral-300 text-[11px] font-bold uppercase tracking-widest py-3 text-neutral-600 hover:text-neutral-900 hover:border-neutral-900 transition-colors"
          >
            Clear All Filters
          </button>
        </aside>

        {/* Products Grid & Toolbar */}
        <div className="flex-1 flex flex-col space-y-6">
          {/* Toolbar */}
          <div className="flex justify-between items-center border-b border-neutral-100 pb-4">
            {/* Filter Toggle Mobile */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-2 border border-neutral-300 px-4 py-2 text-[12px] uppercase tracking-widest font-bold text-neutral-700"
            >
              <FiSliders size={14} /> Filters
            </button>

            <div className="hidden lg:flex items-center text-[12px] text-neutral-500 font-medium tracking-wide">
              Showing {filteredProducts.length} results
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-[12px] font-semibold text-neutral-600 tracking-wider uppercase hidden sm:inline">
                Sort By:
              </label>
              <select
                id="sort"
                value={sortOption}
                onChange={(e) => handleSortChange(e.target.value)}
                className="border border-neutral-300 bg-white text-[12px] uppercase tracking-wider font-semibold py-2 px-3 outline-none focus:border-neutral-900"
              >
                <option value="featured">Featured</option>
                <option value="popular">Best Sellers</option>
                <option value="newest">New Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center space-y-4">
              <p className="text-[15px] text-neutral-500 font-medium tracking-wider">
                No jewelry items match your filters.
              </p>
              <button
                onClick={handleClearFilters}
                className="bg-neutral-950 text-white px-6 py-3 text-[12px] uppercase tracking-widest font-bold hover:bg-neutral-800 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group relative flex flex-col h-full bg-[#FCFCFC] border border-neutral-100 p-4 transition-all duration-300 hover:shadow-md hover:border-neutral-200"
                >
                  {/* Image Container */}
                  <Link
                    href={`/product/${product.id}`}
                    className="relative h-[280px] bg-neutral-50 mb-4 overflow-hidden flex items-center justify-center"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="object-contain w-full h-full p-4 transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {product.isNew && (
                        <span className="bg-neutral-950 text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
                          New
                        </span>
                      )}
                      {product.isSale && (
                        <span className="bg-accent-red text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
                          Sale
                        </span>
                      )}
                      {product.isBestSeller && (
                        <span className="bg-accent-gold text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
                          Bestseller
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Title & Rating */}
                  <div className="flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <span className="text-[10px] tracking-wider text-neutral-400 font-bold uppercase">
                        {product.materials}
                      </span>
                      <Link href={`/product/${product.id}`} className="block">
                        <h3 className="text-[13px] font-luxury font-bold uppercase tracking-wider text-neutral-950 line-clamp-2 hover:text-accent-gold transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <div className="flex items-center gap-1.5">
                        {product.originalPrice ? (
                          <>
                            <span className="text-[13px] font-bold text-accent-red">
                              SGD ${product.price.toLocaleString()}
                            </span>
                            <span className="text-[11px] text-neutral-400 line-through">
                              SGD ${product.originalPrice.toLocaleString()}
                            </span>
                          </>
                        ) : (
                          <span className="text-[13px] font-bold text-neutral-950">
                            SGD ${product.price.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {/* Add To Cart Quick Action */}
                      <button
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.images[0],
                            size: product.sizes ? product.sizes[0] : undefined,
                          })
                        }
                        className="text-[10px] tracking-widest font-bold uppercase border border-neutral-900 bg-transparent text-neutral-900 px-3 py-1.5 hover:bg-neutral-900 hover:text-white transition-all duration-300"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mobile Drawer Filters Overlay */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div onClick={() => setShowMobileFilters(false)} className="fixed inset-0 bg-black/40" />

          {/* Drawer content */}
          <div className="relative w-80 max-w-md bg-white h-full flex flex-col p-6 overflow-y-auto space-y-8 z-10 animate-slide-in">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-4">
              <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase">
                Filter & Sort
              </h2>
              <button onClick={() => setShowMobileFilters(false)} className="text-neutral-500 hover:text-neutral-900">
                <FiX size={20} />
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-4">
              <h3 className="text-[12px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-1">
                Category
              </h3>
              <div className="flex flex-col space-y-2">
                {categoriesList.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      handleCategoryChange(cat);
                      setShowMobileFilters(false);
                    }}
                    className={`text-[12px] text-left uppercase tracking-wider font-semibold py-1 flex justify-between items-center ${
                      selectedCategory === cat ? "text-accent-gold font-bold" : "text-neutral-600"
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <FiCheck size={12} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Material Filter */}
            <div className="space-y-4">
              <h3 className="text-[12px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-1">
                Gemstone & Metal
              </h3>
              <div className="flex flex-col space-y-2">
                {materialsList.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => {
                      handleMaterialChange(mat);
                      setShowMobileFilters(false);
                    }}
                    className={`text-[12px] text-left uppercase tracking-wider font-semibold py-1 flex justify-between items-center ${
                      selectedMaterial === mat ? "text-accent-gold font-bold" : "text-neutral-600"
                    }`}
                  >
                    <span>{mat}</span>
                    {selectedMaterial === mat && <FiCheck size={12} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Sale filter */}
            <div className="pt-2">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlySale}
                  onChange={(e) => {
                    setOnlySale(e.target.checked);
                    updateURL({ sale: e.target.checked });
                    setShowMobileFilters(false);
                  }}
                  className="w-4 h-4 border border-neutral-300 accent-neutral-950"
                />
                <span className="text-[12px] uppercase font-bold tracking-widest text-accent-red">
                  Only Sale Items
                </span>
              </label>
            </div>

            {/* Clear All */}
            <button
              onClick={() => {
                handleClearFilters();
                setShowMobileFilters(false);
              }}
              className="w-full text-center border border-neutral-300 text-[11px] font-bold uppercase tracking-widest py-3 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="w-full flex-1 flex flex-col items-center justify-center py-20 font-sans">
        <div className="w-10 h-10 border-4 border-neutral-900 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[12px] uppercase tracking-widest text-neutral-400 font-bold">Loading Collections...</p>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
