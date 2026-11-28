"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  CreditCard,
  Grid2x2,
  MapPin,
  ShoppingBag,
  ShoppingCart,
  Store,
  Truck,
  Warehouse,
  Zap,
} from "lucide-react";
import { CATEGORIES, HERO_BANNER_IMAGE } from "@/data/products";
import { useStoreData } from "@/context/StoreDataContext";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { WhatsAppIcon } from "@/components/BrandIcons";

export default function HomePage() {
  const { products, config } = useStoreData();
  const featuredProducts = products.filter((p) => p.isFeatured || p.isBestseller).slice(0, 8);

  return (
    <div className="flex flex-col w-full">
      {/* TOP PROMO ANNOUNCEMENT & 3-STEP GUIDE STRIP */}
      <section className="w-full bg-surface-container-low px-4 sm:px-6 lg:px-8 py-5 border-b border-surface-container-high/50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary text-on-primary text-[11px] font-extrabold uppercase tracking-wider">
                  Kabayan Grocery Catalog
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-secondary font-bold">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  Live Delivery in Al Khobar &amp; Dammam
                </span>
              </div>
              <p className="text-xs sm:text-sm text-on-surface mt-1 max-w-xl">
                Authentic Pinoy staples straight to your flat. Browse the catalog, select quantities,
                and send your order request via WhatsApp — pay Cash or Mada on delivery!
              </p>
            </div>
          </div>

          {/* Quick 3-Step Badges */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 text-on-surface shrink-0">
            <div className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-full shadow-xs border border-surface-container-high/50">
              <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-[11px] flex items-center justify-center font-extrabold">
                1
              </span>
              <span className="text-xs font-bold">Pick &amp; Add</span>
            </div>
            <ChevronRight className="w-4 h-4 text-outline hidden sm:inline" />
            <div className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-full shadow-xs border border-surface-container-high/50">
              <span className="w-5 h-5 rounded-full bg-brand-yellow text-on-tertiary-fixed text-[11px] flex items-center justify-center font-extrabold">
                2
              </span>
              <span className="text-xs font-bold">Review Items</span>
            </div>
            <ChevronRight className="w-4 h-4 text-outline hidden sm:inline" />
            <div className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-full shadow-xs border border-surface-container-high/50">
              <span className="w-5 h-5 rounded-full bg-secondary text-on-secondary text-[11px] flex items-center justify-center font-extrabold">
                3
              </span>
              <span className="text-xs font-bold text-secondary">Send via WhatsApp</span>
            </div>
          </div>
        </div>
      </section>

      {/* HERO BANNER SECTION */}
      <section className="w-full px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-lg bg-on-surface min-h-[400px] lg:min-h-[450px] flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            {/* Hero Visual */}
            <ProductImage
              src={HERO_BANNER_IMAGE}
              alt="PINAS Supermarket Filipino grocery shelves"
              label="PINAS SUPERMARKET"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Rich Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface via-on-surface/75 to-on-surface/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/50 via-transparent to-transparent" />

            {/* Top Pills */}
            <div className="relative z-10 flex flex-wrap items-center gap-2.5 mb-3">
              <span className="px-3.5 py-1 rounded-full bg-brand-yellow text-on-tertiary-fixed text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <Zap className="w-3.5 h-3.5 text-tertiary" />
                Special Offer: Save SAR 6 on Jasmine Rice 5kg
              </span>
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" />
                Same-Day Delivery • Al Khobar &amp; Dammam • Min. {config.currency} {config.minOrderAmount}
              </span>
            </div>

            {/* Headline & Brands */}
            <div className="relative z-10 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {config.tagline}
              </h1>
              <p className="text-sm sm:text-base text-surface-container-high mt-3 max-w-2xl leading-relaxed">
                Everything your kitchen misses — Datu Puti, Silver Swan, Lucky Me!, Mama Sita&apos;s,
                Purefoods, Argentina, and Century Tuna. Select your groceries online and send your
                order request straight to our WhatsApp dispatch desk.
              </p>

              <div className="flex items-center gap-2 mt-4 flex-wrap">
                <span className="text-[11px] font-bold text-brand-yellow uppercase tracking-wider mr-1">
                  Top Brands:
                </span>
                {["Datu Puti", "Lucky Me!", "Silver Swan", "Mama Sita's", "Purefoods", "Century Tuna"].map(
                  (brand) => (
                    <span
                      key={brand}
                      className="px-2.5 py-0.5 rounded-full bg-white/95 text-on-surface text-[11px] font-bold"
                    >
                      {brand}
                    </span>
                  )
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-6">
                <Link
                  href="/catalog"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-white text-sm font-bold shadow-lg hover:bg-primary transition-all"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Browse Full Catalog</span>
                </Link>
                <a
                  href={`https://wa.me/${config.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white text-secondary text-sm font-bold shadow-sm hover:bg-secondary-container transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp ({config.whatsappDisplay})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SHOWCASE GRID */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-1.5 text-primary text-xs font-extrabold uppercase tracking-wider mb-1">
                <Grid2x2 className="w-4 h-4" />
                <span>Explore Fresh Aisles</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                Categories You Love
              </h2>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1 text-primary text-sm font-bold hover:underline"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/catalog?category=${cat.slug}`}
                className="group relative bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col p-3.5 border border-surface-container-high/50"
              >
                <div className="w-full h-40 rounded-xl overflow-hidden relative bg-surface-container">
                  <ProductImage
                    src={cat.image}
                    alt={cat.name}
                    label={cat.shortName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-on-surface shadow-xs">
                    {cat.itemCountLabel} Items
                  </span>
                </div>
                <div className="pt-3 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-on-surface group-hover:text-primary transition-colors">
                      {cat.name}
                    </h3>
                    <ChevronRight className="w-4 h-4 text-outline group-hover:text-primary shrink-0 transition-colors" />
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TODAY'S OFFERS & KABAYAN FAVORITES */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-10 bg-surface-container-low/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-1.5 text-secondary text-xs font-extrabold uppercase tracking-wider mb-1">
                <ShoppingBag className="w-4 h-4" />
                <span>Must-Have Staples</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                Today&apos;s Offers &amp; Kabayan Favorites
              </h2>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              <span>Explore full catalog</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY INFORMATION & WHATSAPP PROCESS BANNER */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-surface-container to-surface-container-high rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-extrabold w-fit">
                  <Truck className="w-4 h-4" />
                  <span>Fast Local Doorstep Dispatch</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                  Daily Delivery Across Al Khobar &amp; Dammam
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Serving our Kabayan community across <strong>Al Khobar</strong> (Thuqbah,
                  Shamalia, Rakah, Ulaya, Corniche) and <strong>Dammam</strong> (Al Adamah, Al
                  Jalawiyah, Al Faisaliyah, Al Danah). Minimum order is{" "}
                  <strong className="text-primary">{config.currency} {config.minOrderAmount}</strong>, with{" "}
                  <strong className="text-secondary">
                    FREE delivery on orders {config.currency} {config.freeDeliveryThreshold}+
                  </strong>
                  .
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div className="flex items-start gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-xs">
                    <CreditCard className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs font-extrabold text-on-surface">
                        No Online Payment Needed
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Pay safely with Cash or portable Mada terminal when your groceries arrive.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-xs">
                    <Clock className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs font-extrabold text-on-surface">
                        2-Hour Express Windows
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Same-day delivery slots confirmed directly with you on WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Step Card */}
              <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-6 shadow-sm flex flex-col justify-between border border-surface-container-high/50">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-outline">
                    How WhatsApp Ordering Works
                  </span>
                  <h3 className="text-lg font-extrabold text-on-surface mt-1 mb-4">
                    Simple, Direct &amp; Hassle-Free
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-extrabold text-xs shrink-0">
                        1
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-on-surface">
                          Select Items &amp; Quantities
                        </h4>
                        <p className="text-xs text-on-surface-variant">
                          Browse the catalog and pick your rice, canned goods, sauces, and snacks.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-brand-yellow/30 text-on-tertiary-fixed flex items-center justify-center font-extrabold text-xs shrink-0">
                        2
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-on-surface">
                          Enter Name, Phone &amp; Address
                        </h4>
                        <p className="text-xs text-on-surface-variant">
                          Review your estimated total (min. {config.currency} {config.minOrderAmount}) and
                          fill in your Khobar or Dammam address.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-secondary/15 text-secondary flex items-center justify-center font-extrabold text-xs shrink-0">
                        3
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-on-surface">
                          Send Request via WhatsApp
                        </h4>
                        <p className="text-xs text-on-surface-variant">
                          Your complete itemized list opens in WhatsApp ready to send to{" "}
                          {config.whatsappDisplay}.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-surface-container flex flex-col gap-2">
                  <Link
                    href="/whatsapp-order"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary text-on-secondary text-sm font-bold hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Go to WhatsApp Order Page</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORE LOCATIONS */}
      <section className="w-full px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.branches.map((branch, idx) => (
            <div
              key={branch.name}
              className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm flex items-start gap-4 border border-surface-container-high/50"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  idx === 0
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-secondary text-on-secondary"
                }`}
              >
                {idx === 0 ? <Store className="w-6 h-6" /> : <Warehouse className="w-6 h-6" />}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-on-surface">{branch.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-bold">
                    {branch.hours}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </p>
                <p className="text-xs text-secondary font-bold mt-2">{branch.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
