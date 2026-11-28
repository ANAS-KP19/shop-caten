"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ListChecks, ShoppingBag } from "lucide-react";
import { useOrderList } from "@/context/OrderListContext";
import { useStoreData } from "@/context/StoreDataContext";
import { WhatsAppIcon } from "./BrandIcons";

export function FloatingOrderDock() {
  const pathname = usePathname();
  const {
    totalUniqueItems,
    totalPackages,
    estimatedSubtotal,
    meetsMinimumOrder,
    remainingForMinimum,
    hasHydrated,
  } = useOrderList();
  const { config } = useStoreData();

  // Hide dock on the WhatsApp order page itself or before hydration or when nothing is selected
  if (!hasHydrated || pathname === "/whatsapp-order" || totalUniqueItems === 0) {
    return null;
  }

  return (
    <aside className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_-4px_24px_rgba(0,0,0,0.12)] border-t border-surface-container-high px-4 py-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-brand-yellow text-on-tertiary-fixed text-[11px] font-extrabold flex items-center justify-center shadow-xs">
              {totalPackages}
            </span>
          </div>

          <div className="flex flex-col min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-sm sm:text-base font-extrabold text-on-surface">
                {totalUniqueItems} {totalUniqueItems === 1 ? "item" : "items"} selected
              </span>
              <span className="text-sm sm:text-base font-extrabold text-primary">
                (Est. {config.currency} {estimatedSubtotal.toFixed(2)})
              </span>
              {meetsMinimumOrder ? (
                <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-extrabold">
                  Min. {config.currency} {config.minOrderAmount} Met ✓
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-extrabold">
                  Add {config.currency} {remainingForMinimum.toFixed(2)} for min. order
                </span>
              )}
            </div>
            <span className="text-xs text-on-surface-variant hidden md:inline">
              No online payment required • Pay Cash or Mada on delivery in Al Khobar &amp; Dammam
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/selected-items"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface text-xs sm:text-sm font-bold hover:bg-surface-container-high transition-colors"
          >
            <ListChecks className="w-4 h-4" />
            <span>Selected Items</span>
          </Link>

          <Link
            href="/whatsapp-order"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-on-secondary text-xs sm:text-sm font-bold shadow-md hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-all"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp Order</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
