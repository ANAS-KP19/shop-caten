"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Minus,
  Plus,
  Send,
  ShoppingBasket,
  Sparkles,
  Timer,
  Trash2,
  Truck,
} from "lucide-react";
import { useOrderList } from "@/context/OrderListContext";
import { useStoreData } from "@/context/StoreDataContext";
import { ProductImage } from "@/components/ProductImage";
import { WhatsAppIcon } from "@/components/BrandIcons";

export default function SelectedItemsPage() {
  const { config } = useStoreData();
  const {
    selectedItems,
    totalUniqueItems,
    totalPackages,
    estimatedSubtotal,
    meetsMinimumOrder,
    remainingForMinimum,
    freeDeliveryRemaining,
    hasHydrated,
    increment,
    decrement,
    removeItem,
    clearAll,
    loadStarterBasket,
  } = useOrderList();

  const deliveryPercent = Math.min(
    100,
    Math.max(0, Math.round((estimatedSubtotal / config.freeDeliveryThreshold) * 100))
  );

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
              <Truck className="w-3.5 h-3.5" />
              Al Khobar &amp; Dammam Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
              <WhatsAppIcon className="w-3.5 h-3.5" />
              Direct WhatsApp Dispatch
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
            Selected Items
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1">
            Review your items and adjust quantities before sending your order request to PINAS
            Supermarket via WhatsApp. No checkout or login required.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm border border-surface-container-high/50 shrink-0">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Timer className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Minimum Order
            </span>
            <span className="text-sm font-extrabold text-on-surface">
              {config.currency} {config.minOrderAmount}.00
            </span>
          </div>
        </div>
      </div>

      {/* 3-Step Indicator */}
      <div className="w-full bg-surface-container-lowest rounded-2xl p-4 sm:p-5 shadow-sm border border-surface-container-high/50 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-2">
          <Link href="/catalog" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                Step 1 • Catalog
              </span>
              <span className="text-sm font-bold text-on-surface group-hover:text-primary truncate">
                Browse Products
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3 sm:border-l sm:border-surface-container-high/70 sm:pl-4">
            <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm ring-4 ring-primary/15">
              <ClipboardList className="w-4 h-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] text-primary uppercase tracking-wider font-extrabold">
                Step 2 • Active
              </span>
              <span className="text-sm text-primary font-extrabold truncate">
                Review Selected Items
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:border-l sm:border-surface-container-high/70 sm:pl-4 opacity-70">
            <div className="w-8 h-8 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
              <Send className="w-4 h-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                Step 3 • Next
              </span>
              <span className="text-sm font-bold text-on-surface truncate">Send via WhatsApp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Selected Items */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-baseline gap-2.5">
              <h2 className="text-xl font-extrabold text-on-surface">Selected Groceries</h2>
              <span className="text-xs font-bold text-on-surface-variant bg-surface-container-high px-2.5 py-0.5 rounded-full">
                {totalUniqueItems} {totalUniqueItems === 1 ? "Item" : "Items"}
              </span>
            </div>
            <span className="text-xs text-on-surface-variant hidden sm:inline">
              Prices in SAR • Al Khobar &amp; Dammam
            </span>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container-high/50 overflow-hidden divide-y divide-surface-container-high/40">
            {!hasHydrated ? (
              <div className="p-8 text-center text-sm text-on-surface-variant">
                Loading your selected items...
              </div>
            ) : selectedItems.length === 0 ? (
              <div className="p-10 text-center flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                  <ShoppingBasket className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-extrabold text-on-surface">
                  No items selected yet
                </h3>
                <p className="text-sm text-on-surface-variant max-w-md">
                  Browse our Filipino grocery catalog to select Jasmine rice, sauces, canned goods,
                  snacks, and frozen items for your WhatsApp order request.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-3">
                  <Link
                    href="/catalog"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors shadow-sm"
                  >
                    <span>Browse Product Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={loadStarterBasket}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold hover:bg-tertiary-fixed-dim transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Fill Sample Kabayan List</span>
                  </button>
                </div>
              </div>
            ) : (
              selectedItems.map(({ product, quantity, lineTotal }) => (
                <div
                  key={product.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface-container-low/30 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-20 h-20 rounded-xl bg-surface-container-low overflow-hidden shrink-0 relative">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        label={product.brand}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                        {product.categoryLabel} • {product.packSize}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-on-surface truncate leading-snug">
                        {product.name}
                      </h3>
                      <span className="text-xs text-on-surface-variant mt-0.5">
                        Unit Price:{" "}
                        <span className="font-bold text-on-surface">
                          SAR {product.price.toFixed(2)}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-surface-container-high/40">
                    <div className="flex items-center bg-surface-container-low rounded-full p-1">
                      <button
                        type="button"
                        onClick={() => decrement(product.id)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors shadow-xs cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center text-sm font-extrabold text-on-surface">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => increment(product.id)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors shadow-xs cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-end min-w-[78px]">
                        <span className="text-[11px] text-on-surface-variant">Subtotal</span>
                        <span className="text-sm sm:text-base font-extrabold text-primary">
                          SAR {lineTotal.toFixed(2)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="w-8 h-8 rounded-full hover:bg-error-container text-on-surface-variant hover:text-error transition-colors flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container text-on-surface text-xs font-bold hover:bg-surface-container-highest transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Catalog (Add More Items)</span>
            </Link>

            {selectedItems.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/50 text-xs font-bold transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear Entire List</span>
              </button>
            )}
          </div>

          {/* Malasakit Note */}
          <div className="bg-surface-container-low rounded-2xl p-5 mt-2 flex items-start gap-4 border border-surface-container-high/40">
            <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 mt-0.5">
              <Handshake className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-on-surface">
                Kabayan Malasakit Guarantee
              </span>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                If any selected item is temporarily out of stock in our Al Khobar or Dammam
                branch, our WhatsApp coordinator will confirm genuine substitutes with you before
                dispatching.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Estimated Order Summary */}
        <div className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-28">
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-md border border-surface-container-high/60 flex flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container-high/60">
              <h2 className="text-lg font-extrabold text-on-surface">Estimated Order Summary</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-[11px] font-bold text-on-surface-variant">
                Step 2 of 3
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center text-sm text-on-surface-variant">
                <span>Total Selected Items:</span>
                <span className="font-bold text-on-surface">
                  {totalPackages} pcs ({totalUniqueItems} {totalUniqueItems === 1 ? "item" : "items"})
                </span>
              </div>
              <div className="flex justify-between items-center text-sm text-on-surface-variant">
                <span>Estimated Total:</span>
                <span className="text-2xl font-extrabold text-primary">
                  SAR {estimatedSubtotal.toFixed(2)}
                </span>
              </div>

              {/* Minimum Order Requirement Banner */}
              {meetsMinimumOrder ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary-container text-on-secondary-container">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-xs font-bold">
                    Minimum order requirement met (Min. {config.currency} {config.minOrderAmount})
                  </span>
                </div>
              ) : (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-error-container text-on-error-container">
                  <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold">
                      Add SAR {remainingForMinimum.toFixed(2)} more to reach the SAR{" "}
                      {config.minOrderAmount} minimum order.
                    </span>
                    <Link href="/catalog" className="text-xs underline font-extrabold">
                      Browse more groceries →
                    </Link>
                  </div>
                </div>
              )}

              {/* Free Delivery Progress */}
              <div className="flex flex-col gap-1.5 pt-2">
                <div className="flex justify-between text-xs">
                  <span className="text-on-surface-variant">
                    Free Delivery ({config.currency} {config.freeDeliveryThreshold}+)
                  </span>
                  <span className="text-secondary font-bold">
                    {freeDeliveryRemaining === 0
                      ? "Unlocked ✓"
                      : `SAR ${freeDeliveryRemaining.toFixed(2)} away`}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full transition-all duration-300"
                    style={{ width: `${deliveryPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 py-3 border-y border-surface-container-high/60 text-xs text-on-surface-variant">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong>Delivery Area:</strong> Al Khobar &amp; Dammam. Exact delivery fee
                  confirmed on WhatsApp.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Banknote className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>
                  <strong>No Online Payment:</strong> Pay Cash or Mada card upon delivery.
                </span>
              </div>
            </div>

            {meetsMinimumOrder ? (
              <Link
                href="/whatsapp-order"
                className="w-full py-4 px-5 rounded-xl bg-primary text-on-primary flex items-center justify-between text-sm font-extrabold hover:bg-primary-container shadow-md transition-all group"
              >
                <span className="flex items-center gap-2">
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>PROCEED TO WHATSAPP ORDER</span>
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  href="/whatsapp-order"
                  className="w-full py-3.5 px-5 rounded-xl bg-surface-container-high text-on-surface-variant flex items-center justify-between text-xs font-bold hover:bg-surface-container-highest transition-all"
                >
                  <span>Preview WhatsApp Order Form (Min. {config.currency} {config.minOrderAmount})</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
