"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MapPin, Search, ShoppingBasket, Truck, X } from "lucide-react";
import { useOrderList } from "@/context/OrderListContext";
import { useStoreData } from "@/context/StoreDataContext";
import { PinasLogo, WhatsAppIcon } from "./BrandIcons";

function HeaderSearchInput({ onSubmitted }: { onSubmitted?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    const params = new URLSearchParams(pathname === "/catalog" ? searchParams.toString() : "");
    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }
    const qs = params.toString();
    router.push(qs ? `/catalog?${qs}` : "/catalog");
    onSubmitted?.();
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full flex items-center">
      <Search className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Philippine favorites, rice, sauces, snacks..."
        className="w-full pl-10 pr-20 py-2 bg-surface-container-low text-on-surface placeholder:text-on-surface-variant text-xs sm:text-sm rounded-full outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
      />
      <button
        type="submit"
        className="absolute right-1.5 px-3 py-1 rounded-full bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}

export function Header() {
  const pathname = usePathname();
  const { totalUniqueItems, estimatedSubtotal, hasHydrated } = useOrderList();
  const { config } = useStoreData();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/catalog", label: "Product Catalog" },
    { href: "/selected-items", label: "Selected Items" },
    { href: "/whatsapp-order", label: "WhatsApp Order" },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
      {/* Top Announcement Bar */}
      <div className="bg-primary text-on-primary py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-xs font-bold">
          <Truck className="w-4 h-4 shrink-0 text-brand-yellow" />
          <span>
            Daily delivery to Al Khobar &amp; Dammam • Min. order {config.currency} {config.minOrderAmount} • No
            card or login needed, order via WhatsApp!
          </span>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="h-18 sm:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
          <PinasLogo className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 shadow-sm rounded-xl" />
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-extrabold text-primary leading-tight tracking-tight group-hover:text-primary-container transition-colors">
              {config.name}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 mt-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] sm:text-[11px] font-bold w-fit">
              <MapPin className="w-3 h-3 shrink-0" />
              Al Khobar &amp; Dammam, KSA
            </span>
          </div>
        </Link>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <Suspense
            fallback={
              <div className="w-full h-9 rounded-full bg-surface-container-low animate-pulse" />
            }
          >
            <HeaderSearchInput />
          </Suspense>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={`https://wa.me/${config.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-secondary text-on-secondary text-xs font-bold hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-colors shadow-xs"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp: {config.whatsappDisplay}</span>
          </a>

          <Link
            href="/selected-items"
            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-primary-container text-on-primary-container text-xs font-bold shadow-sm hover:bg-primary hover:text-on-primary transition-all"
          >
            <ShoppingBasket className="w-4 h-4 shrink-0" />
            <span>
              {hasHydrated ? (
                <>
                  {totalUniqueItems} {totalUniqueItems === 1 ? "item" : "items"} (SAR{" "}
                  {estimatedSubtotal.toFixed(2)})
                </>
              ) : (
                "Selected (0)"
              )}
            </span>
          </Link>
        </div>
      </div>

      {/* Sub-Navigation Bar */}
      <div className="border-t border-surface-container-high/70 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar py-2.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap pb-1 text-xs sm:text-sm transition-colors ${
                    isActive
                      ? "text-primary font-extrabold border-b-2 border-primary"
                      : "text-on-surface-variant hover:text-on-surface font-semibold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Toggle product search"
            className="md:hidden p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
          >
            {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Expandable Search */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 pb-3 pt-1 border-t border-surface-container-low">
            <Suspense fallback={null}>
              <HeaderSearchInput onSubmitted={() => setMobileSearchOpen(false)} />
            </Suspense>
          </div>
        )}
      </div>
    </header>
  );
}
