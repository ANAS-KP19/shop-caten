"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Filter,
  Flame,
  Home,
  Search,
  Sparkles,
  Tag,
  Truck,
  X,
} from "lucide-react";
import { CATEGORIES, CategorySlug, TOP_BRANDS } from "@/data/products";
import { useStoreData } from "@/context/StoreDataContext";
import { ProductCard } from "./ProductCard";
import { WhatsAppIcon } from "./BrandIcons";

type QuickTab = "all" | "bestsellers" | "offers" | "new";
type PriceRange = "all" | "under-15" | "15-30" | "30-plus";
type SortOption = "popularity" | "price-asc" | "price-desc" | "name-asc";

export function CatalogClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, config } = useStoreData();

  const rawCategory = searchParams.get("category");
  const selectedCategory: CategorySlug | "all" =
    rawCategory && CATEGORIES.some((c) => c.slug === rawCategory)
      ? (rawCategory as CategorySlug)
      : "all";
  const searchQuery = searchParams.get("q") || "";

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [quickTab, setQuickTab] = useState<QuickTab>("all");
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const updateUrlParams = (updates: { category?: CategorySlug | "all"; q?: string }) => {
    const params = new URLSearchParams(searchParams.toString());
    if (updates.category !== undefined) {
      if (updates.category === "all") params.delete("category");
      else params.set("category", updates.category);
    }
    if (updates.q !== undefined) {
      if (!updates.q.trim()) params.delete("q");
      else params.set("q", updates.q);
    }
    const qs = params.toString();
    router.replace(qs ? `/catalog?${qs}` : "/catalog", { scroll: false });
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetAllFilters = () => {
    setSelectedBrands([]);
    setPriceRange("all");
    setQuickTab("all");
    setSortBy("popularity");
    router.replace("/catalog", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = products.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) return false;

      if (q) {
        const haystack =
          `${product.name} ${product.brand} ${product.categoryLabel} ${product.subtitle} ${product.packSize}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;

      if (priceRange === "under-15" && product.price >= 15) return false;
      if (priceRange === "15-30" && (product.price < 15 || product.price > 30)) return false;
      if (priceRange === "30-plus" && product.price <= 30) return false;

      if (quickTab === "bestsellers" && !product.isBestseller) return false;
      if (quickTab === "offers" && !product.isPromo && !product.originalPrice) return false;
      if (quickTab === "new" && !product.isNew) return false;

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      return b.popularity - a.popularity;
    });
  }, [products, selectedCategory, searchQuery, selectedBrands, priceRange, quickTab, sortBy]);

  const activeCategoryName =
    selectedCategory === "all"
      ? "All Filipino Groceries"
      : CATEGORIES.find((c) => c.slug === selectedCategory)?.name || "All Products";

  const hasActiveFilters =
    selectedCategory !== "all" ||
    searchQuery.trim() !== "" ||
    selectedBrands.length > 0 ||
    priceRange !== "all" ||
    quickTab !== "all";

  return (
    <div className="flex flex-col w-full pt-6">
      {/* Breadcrumb & Dispatch Hub Strip */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 py-2">
          <nav className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-on-surface-variant">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-outline" />
            <span className="text-primary font-bold">{activeCategoryName}</span>
          </nav>

          <div className="flex items-center gap-2 bg-surface-container-high px-3.5 py-1.5 rounded-full text-on-surface text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-on-surface-variant">Dispatching from:</span>
            <span className="font-bold">Al Khobar &amp; Dammam Direct Hubs</span>
            <Truck className="w-3.5 h-3.5 text-secondary" />
          </div>
        </div>
      </section>

      {/* Main Layout */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-sm font-bold text-on-surface shadow-xs cursor-pointer"
          >
            <Filter className="w-4 h-4 text-primary" />
            <span>{mobileFiltersOpen ? "Hide Filters" : "Categories & Brand Filters"}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-bold text-primary hover:underline cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDEBAR */}
          <aside
            className={`lg:col-span-3 flex-col gap-5 w-full ${
              mobileFiltersOpen ? "flex" : "hidden lg:flex"
            }`}
          >
            {/* Categories */}
            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/50 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-on-surface">Categories</h2>
                <span className="text-[11px] font-bold text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-full">
                  {CATEGORIES.length} Aisles
                </span>
              </div>
              <ul className="flex flex-col gap-1 text-xs sm:text-sm font-semibold">
                <li>
                  <button
                    type="button"
                    onClick={() => updateUrlParams({ category: "all" })}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                      selectedCategory === "all"
                        ? "bg-primary text-on-primary font-bold shadow-xs"
                        : "text-on-surface hover:bg-surface-container-low"
                    }`}
                  >
                    <span>All Items</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] ${
                        selectedCategory === "all"
                          ? "bg-white/20 text-white"
                          : "text-on-surface-variant"
                      }`}
                    >
                      {products.length}
                    </span>
                  </button>
                </li>
                {CATEGORIES.map((cat) => {
                  const count = products.filter((p) => p.category === cat.slug).length;
                  const active = selectedCategory === cat.slug;
                  return (
                    <li key={cat.slug}>
                      <button
                        type="button"
                        onClick={() => updateUrlParams({ category: cat.slug })}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                          active
                            ? "bg-primary text-on-primary font-bold shadow-xs"
                            : "text-on-surface hover:bg-surface-container-low"
                        }`}
                      >
                        <span className="truncate pr-2">{cat.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] shrink-0 ${
                            active ? "bg-white/20 text-white" : "text-on-surface-variant"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Brand Filter */}
            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/50 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-on-surface">Top Kabayan Brands</h2>
                {selectedBrands.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedBrands([])}
                    className="text-xs font-bold text-primary hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-2 text-xs sm:text-sm">
                {TOP_BRANDS.map((brand) => {
                  const count = products.filter((p) => p.brand === brand).length;
                  return (
                    <label
                      key={brand}
                      className="flex items-center justify-between cursor-pointer group py-0.5"
                    >
                      <span className="flex items-center gap-2.5 text-on-surface group-hover:text-primary transition-colors">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => toggleBrand(brand)}
                          className="w-4 h-4 rounded accent-primary cursor-pointer"
                        />
                        <span>{brand}</span>
                      </span>
                      <span className="text-outline text-xs font-semibold">{count}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Price Presets */}
            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-surface-container-high/50 flex flex-col gap-3">
              <h2 className="text-base font-extrabold text-on-surface">Price Range (SAR)</h2>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "all", label: "All Prices" },
                    { id: "under-15", label: "Under SAR 15" },
                    { id: "15-30", label: "SAR 15 - 30" },
                    { id: "30-plus", label: "SAR 30+" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPriceRange(opt.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      priceRange === opt.id
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp Request Callout */}
            <div className="bg-gradient-to-br from-secondary to-on-secondary-container text-white p-5 rounded-2xl flex flex-col gap-3 shadow-sm">
              <h3 className="text-base font-extrabold">Looking for a specific item?</h3>
              <p className="text-xs text-white/90 leading-relaxed">
                Message our Al Khobar &amp; Dammam team directly. If it&apos;s from the Philippines,
                we can check our shelves for you!
              </p>
              <a
                href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                  "Mabuhay PINAS Supermarket! I'm looking for a specific Philippine grocery item:"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-white text-secondary text-xs font-extrabold shadow-xs hover:bg-secondary-container transition-colors flex items-center justify-center gap-1.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Request via WhatsApp</span>
              </a>
            </div>
          </aside>

          {/* RIGHT WORKSPACE */}
          <div className="lg:col-span-9 flex flex-col gap-6 w-full">
            {/* Search & Controls Toolbar */}
            <div className="bg-surface-container-lowest p-4 sm:p-6 rounded-2xl shadow-sm border border-surface-container-high/50 flex flex-col gap-4">
              <div className="relative w-full">
                <Search className="w-5 h-5 text-outline absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => updateUrlParams({ q: e.target.value })}
                  placeholder="Search products, brands (e.g. Jasmine Rice, Sinigang, Corned Beef, Silka)..."
                  className="w-full pl-12 pr-10 py-3 bg-surface-container-low text-on-surface placeholder:text-on-surface-variant text-sm rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => updateUrlParams({ q: "" })}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-outline hover:bg-surface-container-high cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {/* Quick Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                  <button
                    type="button"
                    onClick={() => setQuickTab("all")}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer transition-colors ${
                      quickTab === "all"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    All Products
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickTab("bestsellers")}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer transition-colors ${
                      quickTab === "bestsellers"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-primary-container" />
                    <span>Kabayan Bestsellers</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickTab("offers")}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer transition-colors ${
                      quickTab === "offers"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    <Tag className="w-3.5 h-3.5 text-tertiary" />
                    <span>Sale / Offers</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickTab("new")}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer transition-colors ${
                      quickTab === "new"
                        ? "bg-primary text-on-primary shadow-xs"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-secondary" />
                    <span>New Arrivals</span>
                  </button>
                </div>

                {/* Sort Select */}
                <div className="flex items-center gap-2 ml-auto">
                  <label htmlFor="catalog-sort" className="text-xs font-semibold text-on-surface-variant">
                    Sort by:
                  </label>
                  <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-surface-container-low text-on-surface text-xs font-bold px-3 py-2 rounded-lg outline-none cursor-pointer hover:bg-surface-container-high"
                  >
                    <option value="popularity">Popularity</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name (A-Z)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-surface-container-low text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-on-surface">
                    Showing {filteredProducts.length} of {products.length} items
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="text-primary font-bold hover:underline cursor-pointer"
                    >
                      Reset all filters
                    </button>
                  )}
                </div>
                <span className="flex items-center gap-1 text-secondary font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  Stocked in Al Khobar &amp; Dammam • Min. order {config.currency} {config.minOrderAmount}
                </span>
              </div>
            </div>

            {/* PRODUCT GRID */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-lowest rounded-2xl p-10 text-center border border-surface-container-high/50 shadow-sm flex flex-col items-center gap-3">
                <Search className="w-10 h-10 text-outline" />
                <h3 className="text-lg font-extrabold text-on-surface">No matching products found</h3>
                <p className="text-sm text-on-surface-variant max-w-md">
                  Try searching with a different keyword (like &quot;Rice&quot;, &quot;Canton&quot;,
                  or &quot;Vinegar&quot;) or reset your active category and brand filters.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors cursor-pointer"
                >
                  Show All {products.length} Products
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
