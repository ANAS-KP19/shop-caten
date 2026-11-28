"use client";

import React from "react";
import Link from "next/link";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { useStoreData } from "@/context/StoreDataContext";
import { PinasLogo, WhatsAppIcon } from "./BrandIcons";

export function Footer() {
  const { config } = useStoreData();

  return (
    <footer className="w-full bg-surface-container-low text-on-surface border-t border-surface-container-high/60 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <PinasLogo className="h-9 w-9 rounded-lg" />
              <span className="text-base font-extrabold text-primary">{config.name}</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Your trusted Kabayan grocery catalog in the Eastern Province. Authentic Philippine
              flavors delivered to Al Khobar and Dammam.
            </p>
            <div className="inline-flex items-center gap-1.5 text-secondary text-xs font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Catalog only • No online payment or login</span>
            </div>
          </div>

          {/* Store Locations */}
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-bold text-on-surface">Store Locations</span>
            {config.branches.map((branch) => (
              <div key={branch.name} className="text-xs text-on-surface-variant flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">{branch.name}</p>
                  <p>{branch.address}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Hours & Coverage */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold text-on-surface">Delivery &amp; Hours</span>
            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
              <Clock className="w-4 h-4 text-secondary shrink-0" />
              <span>Saturday – Friday: {config.hours}</span>
            </div>
            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              Minimum order <strong className="text-on-surface">{config.currency} {config.minOrderAmount}</strong>.
              Serving Al Khobar and Dammam with Cash or Mada swipe on delivery.
            </p>
          </div>

          {/* Quick WhatsApp */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-bold text-on-surface">Direct WhatsApp Order</span>
            <p className="text-xs text-on-surface-variant">
              Questions or custom grocery requests? Message our Al Khobar &amp; Dammam dispatch desk.
            </p>
            <a
              href={`https://wa.me/${config.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-secondary text-on-secondary text-sm font-bold hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-colors shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{config.whatsappDisplay}</span>
            </a>
            <span className="text-[11px] font-semibold text-on-surface-variant text-center">
              Tagalog &amp; English Support
            </span>
          </div>
        </div>

        <div className="border-t border-surface-container-high mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p>
            © 2026 PINAS Supermarket. Al Khobar &amp; Dammam, Kingdom of Saudi Arabia.
          </p>
          <div className="flex flex-wrap items-center gap-5 font-semibold">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/catalog" className="hover:text-primary transition-colors">
              Product Catalog
            </Link>
            <Link href="/selected-items" className="hover:text-primary transition-colors">
              Selected Items
            </Link>
            <Link href="/whatsapp-order" className="hover:text-primary transition-colors">
              WhatsApp Order
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
