"use client";

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { Product } from "@/data/products";
import { useStoreData } from "@/context/StoreDataContext";

export interface SelectedLineItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

interface OrderListContextValue {
  quantities: Record<string, number>;
  selectedItems: SelectedLineItem[];
  totalUniqueItems: number;
  totalPackages: number;
  estimatedSubtotal: number;
  meetsMinimumOrder: boolean;
  remainingForMinimum: number;
  freeDeliveryRemaining: number;
  hasHydrated: boolean;
  getQuantity: (productId: string) => number;
  addItem: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  setQuantity: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  loadStarterBasket: () => void;
}

const STORAGE_KEY = "pinas_supermarket_selected_items_v1";
const STORE_EVENT = "pinas-order-list-changed";

const OrderListContext = createContext<OrderListContextValue | null>(null);

function subscribeStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getClientSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "{}";
  } catch {
    return "{}";
  }
}

function getServerSnapshot(): string {
  return "{}";
}

function subscribeHydration() {
  return () => {};
}

function parseQuantities(raw: string, products: Product[]): Record<string, number> {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return {};
    const validProductIds = new Set(products.map((product) => product.id));
    const valid: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (validProductIds.has(id) && typeof qty === "number" && qty > 0) {
        valid[id] = Math.floor(qty);
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function writeQuantities(next: Record<string, number>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function OrderListProvider({ children }: { children: React.ReactNode }) {
  const { products, config } = useStoreData();
  const rawSnapshot = useSyncExternalStore(subscribeStore, getClientSnapshot, getServerSnapshot);
  const hasHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const quantities = useMemo(() => parseQuantities(rawSnapshot, products), [products, rawSnapshot]);

  const setQuantity = useCallback(
    (productId: string, qty: number) => {
      const current = parseQuantities(getClientSnapshot(), products);
      const cleanQty = Math.max(0, Math.floor(qty));
      if (cleanQty === 0) {
        if (!(productId in current)) return;
        const next = { ...current };
        delete next[productId];
        writeQuantities(next);
        return;
      }
      writeQuantities({ ...current, [productId]: cleanQty });
    },
    [products]
  );

  const addItem = useCallback((productId: string) => {
    const current = parseQuantities(getClientSnapshot(), products);
    writeQuantities({
      ...current,
      [productId]: (current[productId] || 0) + 1,
    });
  }, [products]);

  const increment = useCallback(
    (productId: string) => {
      addItem(productId);
    },
    [addItem]
  );

  const decrement = useCallback((productId: string) => {
    const current = parseQuantities(getClientSnapshot(), products);
    const qty = current[productId] || 0;
    if (qty <= 1) {
      if (!(productId in current)) return;
      const next = { ...current };
      delete next[productId];
      writeQuantities(next);
      return;
    }
    writeQuantities({ ...current, [productId]: qty - 1 });
  }, [products]);

  const removeItem = useCallback(
    (productId: string) => {
      setQuantity(productId, 0);
    },
    [setQuantity]
  );

  const clearAll = useCallback(() => {
    writeQuantities({});
  }, []);

  const loadStarterBasket = useCallback(() => {
    writeQuantities({
      "rice-jasmine-5kg": 1,
      "dp-twin-1l": 2,
      "lm-pancit-kalamansi-6pk": 1,
      "arg-corned-beef-260g": 2,
      "pf-hotdog-1kg": 1,
    });
  }, []);

  const selectedItems = useMemo<SelectedLineItem[]>(() => {
    return products.filter((p) => (quantities[p.id] || 0) > 0).map((product) => {
      const quantity = quantities[product.id];
      return {
        product,
        quantity,
        lineTotal: Number((product.price * quantity).toFixed(2)),
      };
    });
  }, [products, quantities]);

  const totalUniqueItems = selectedItems.length;
  const totalPackages = useMemo(
    () => selectedItems.reduce((acc, item) => acc + item.quantity, 0),
    [selectedItems]
  );
  const estimatedSubtotal = useMemo(
    () => Number(selectedItems.reduce((acc, item) => acc + item.lineTotal, 0).toFixed(2)),
    [selectedItems]
  );

  const meetsMinimumOrder = estimatedSubtotal >= config.minOrderAmount;
  const remainingForMinimum = Number(
    Math.max(0, config.minOrderAmount - estimatedSubtotal).toFixed(2)
  );
  const freeDeliveryRemaining = Number(
    Math.max(0, config.freeDeliveryThreshold - estimatedSubtotal).toFixed(2)
  );

  const value: OrderListContextValue = {
    quantities,
    selectedItems,
    totalUniqueItems,
    totalPackages,
    estimatedSubtotal,
    meetsMinimumOrder,
    remainingForMinimum,
    freeDeliveryRemaining,
    hasHydrated,
    getQuantity: (id) => quantities[id] || 0,
    addItem,
    increment,
    decrement,
    setQuantity,
    removeItem,
    clearAll,
    loadStarterBasket,
  };

  return <OrderListContext.Provider value={value}>{children}</OrderListContext.Provider>;
}

export function useOrderList() {
  const ctx = useContext(OrderListContext);
  if (!ctx) {
    throw new Error("useOrderList must be used within OrderListProvider");
  }
  return ctx;
}
