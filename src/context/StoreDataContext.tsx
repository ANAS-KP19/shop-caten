"use client";

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { PRODUCTS, Product } from "@/data/products";
import { STORE_CONFIG, StoreConfig } from "@/lib/constants";

export interface StoreData {
  products: Product[];
  config: StoreConfig;
}

interface StoreDataContextValue extends StoreData {
  updateProducts: (products: Product[]) => void;
  updateConfig: (config: StoreConfig) => void;
  resetStoreData: () => void;
  exportStoreData: () => void;
  importStoreData: (file: File) => Promise<StoreData>;
}

const STORAGE_KEY = "pinas_supermarket_store_data_v1";
const STORE_EVENT = "pinas-store-data-changed";
const DEFAULT_DATA: StoreData = {
  products: PRODUCTS,
  config: STORE_CONFIG,
};
const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_DATA);

const StoreDataContext = createContext<StoreDataContextValue | null>(null);

function subscribeStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getClientSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== "object") return false;
  const product = value as Partial<Product>;
  return (
    typeof product.id === "string" &&
    typeof product.name === "string" &&
    typeof product.brand === "string" &&
    typeof product.packSize === "string" &&
    typeof product.category === "string" &&
    typeof product.categoryLabel === "string" &&
    typeof product.price === "number" &&
    typeof product.image === "string" &&
    typeof product.subtitle === "string" &&
    typeof product.inStock === "boolean" &&
    typeof product.popularity === "number"
  );
}

function isStoreConfig(value: unknown): value is StoreConfig {
  if (!value || typeof value !== "object") return false;
  const config = value as Partial<StoreConfig>;
  return (
    typeof config.name === "string" &&
    typeof config.tagline === "string" &&
    typeof config.whatsappNumber === "string" &&
    typeof config.whatsappDisplay === "string" &&
    typeof config.currency === "string" &&
    typeof config.minOrderAmount === "number" &&
    typeof config.freeDeliveryThreshold === "number" &&
    Array.isArray(config.deliveryAreas) &&
    config.deliveryAreas.every((area) => typeof area === "string") &&
    typeof config.hours === "string" &&
    Array.isArray(config.branches) &&
    config.branches.every(
      (branch) =>
        branch &&
        typeof branch.name === "string" &&
        typeof branch.address === "string" &&
        typeof branch.note === "string" &&
        typeof branch.hours === "string"
    )
  );
}

function parseStoreData(raw: string): StoreData {
  try {
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    if (
      Array.isArray(parsed.products) &&
      parsed.products.every(isProduct) &&
      isStoreConfig(parsed.config)
    ) {
      return {
        products: parsed.products,
        config: parsed.config,
      };
    }
  } catch {
    // Fall back to the bundled catalog when storage is invalid.
  }
  return DEFAULT_DATA;
}

function writeStoreData(data: StoreData) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage write errors and keep the current in-memory view.
  }
}

export function StoreDataProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribeStore, getClientSnapshot, getServerSnapshot);
  const data = useMemo(() => parseStoreData(snapshot), [snapshot]);

  const updateProducts = useCallback(
    (products: Product[]) => writeStoreData({ products, config: data.config }),
    [data.config]
  );

  const updateConfig = useCallback(
    (config: StoreConfig) => writeStoreData({ products: data.products, config }),
    [data.products]
  );

  const resetStoreData = useCallback(() => writeStoreData(DEFAULT_DATA), []);

  const exportStoreData = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "pinas-supermarket-catalog.json";
    link.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const importStoreData = useCallback(async (file: File) => {
    const raw = await file.text();
    const imported = parseStoreData(raw);
    if (imported === DEFAULT_DATA) {
      throw new Error("The selected file is not a valid PINAS catalog backup.");
    }
    writeStoreData(imported);
    return imported;
  }, []);

  const value = useMemo<StoreDataContextValue>(
    () => ({
      ...data,
      updateProducts,
      updateConfig,
      resetStoreData,
      exportStoreData,
      importStoreData,
    }),
    [data, exportStoreData, importStoreData, resetStoreData, updateConfig, updateProducts]
  );

  return <StoreDataContext.Provider value={value}>{children}</StoreDataContext.Provider>;
}

export function useStoreData() {
  const context = useContext(StoreDataContext);
  if (!context) {
    throw new Error("useStoreData must be used within StoreDataProvider");
  }
  return context;
}
