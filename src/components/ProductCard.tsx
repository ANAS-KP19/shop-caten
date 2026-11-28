"use client";

import React from "react";
import { Plus, Minus, Snowflake, ShoppingBasket } from "lucide-react";
import { Product } from "@/data/products";
import { useOrderList } from "@/context/OrderListContext";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }: { product: Product }) {
  const { getQuantity, addItem, increment, decrement } = useOrderList();
  const qty = getQuantity(product.id);

  const badgeStyles: Record<NonNullable<Product["badgeVariant"]>, string> = {
    red: "bg-primary text-on-primary",
    green: "bg-secondary text-on-secondary",
    yellow: "bg-tertiary-fixed text-on-tertiary-fixed",
    frozen: "bg-sky-100 text-sky-900",
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group border border-surface-container-high/50">
      <div className="flex flex-col">
        <div className="relative w-full aspect-square bg-surface-container-low rounded-xl overflow-hidden mb-3">
          <ProductImage
            src={product.image}
            alt={product.name}
            label={product.brand}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold flex items-center gap-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            In Stock
          </span>

          {product.badge && (
            <span
              className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm flex items-center gap-1 ${
                badgeStyles[product.badgeVariant || "red"]
              }`}
            >
              {product.badgeVariant === "frozen" && <Snowflake className="w-3 h-3" />}
              {product.badge}
            </span>
          )}
        </div>

        <span className="text-[11px] font-bold text-outline uppercase tracking-wider">
          {product.brand} • {product.packSize}
        </span>
        <h3 className="text-[15px] font-bold text-on-surface line-clamp-2 mt-0.5 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-on-surface-variant mt-1 line-clamp-1">{product.subtitle}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-surface-container-low flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-bold text-primary">SAR</span>
            <span className="text-xl font-extrabold text-primary tracking-tight">
              {product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs line-through text-outline ml-1">
                {product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {qty > 0 && (
            <span className="text-[11px] font-bold text-secondary">
              SAR {(product.price * qty).toFixed(2)}
            </span>
          )}
        </div>

        {qty === 0 ? (
          <button
            type="button"
            onClick={() => addItem(product.id)}
            className="w-full py-2.5 px-4 rounded-full bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer active:scale-[0.98]"
          >
            <ShoppingBasket className="w-4 h-4" />
            <span>SELECT ITEM</span>
          </button>
        ) : (
          <div className="flex items-center justify-between bg-surface-container-low rounded-full p-1 border border-primary/20">
            <button
              type="button"
              onClick={() => decrement(product.id)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors shadow-xs cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className="flex flex-col items-center">
              <span className="text-sm font-extrabold text-on-surface leading-none">{qty}</span>
              <span className="text-[10px] font-semibold text-secondary">Selected</span>
            </div>
            <button
              type="button"
              onClick={() => increment(product.id)}
              aria-label={`Increase quantity of ${product.name}`}
              className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
