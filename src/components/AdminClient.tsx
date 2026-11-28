"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Download,
  Edit3,
  ExternalLink,
  PackagePlus,
  RotateCcw,
  Search,
  Settings2,
  Store,
  Trash2,
  Upload,
} from "lucide-react";
import { CATEGORIES, CategorySlug, Product } from "@/data/products";
import { STORE_CONFIG, StoreBranch, StoreConfig } from "@/lib/constants";
import { useStoreData } from "@/context/StoreDataContext";
import { ProductImage } from "@/components/ProductImage";

type AdminTab = "products" | "settings";

const EMPTY_PRODUCT: Product = {
  id: "new-product",
  name: "",
  brand: "",
  packSize: "",
  category: CATEGORIES[0].slug,
  categoryLabel: CATEGORIES[0].name,
  price: 0,
  image: "",
  subtitle: "",
  inStock: true,
  popularity: 50,
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function cloneConfig(config: StoreConfig): StoreConfig {
  return {
    ...config,
    deliveryAreas: [...config.deliveryAreas],
    branches: config.branches.map((branch) => ({ ...branch })),
  };
}

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-xs font-bold text-on-surface">
      <span>{label}</span>
      {children}
      {hint && <span className="text-[11px] font-medium text-on-surface-variant">{hint}</span>}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-surface-container-high bg-white px-3 py-2.5 text-sm font-medium text-on-surface outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

export function AdminClient() {
  const {
    products,
    config,
    updateProducts,
    updateConfig,
    resetStoreData,
    exportStoreData,
    importStoreData,
  } = useStoreData();
  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [productDraft, setProductDraft] = useState<Product>(EMPTY_PRODUCT);
  const [settingsDraft, setSettingsDraft] = useState<StoreConfig>(() => cloneConfig(config));
  const [areasText, setAreasText] = useState(config.deliveryAreas.join("\n"));
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) =>
      `${product.name} ${product.brand} ${product.categoryLabel}`.toLowerCase().includes(query)
    );
  }, [products, search]);

  const showNotice = (message: string) => {
    setError("");
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  };

  const startNewProduct = () => {
    setActiveTab("products");
    setEditingId(null);
    setProductDraft({ ...EMPTY_PRODUCT, id: `new-product-${products.length + 1}` });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startEditProduct = (product: Product) => {
    setActiveTab("products");
    setEditingId(product.id);
    setProductDraft({ ...product });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveProduct = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const id = slugify(productDraft.id || productDraft.name);
    if (!id || !productDraft.name.trim() || !productDraft.brand.trim()) {
      setError("Add a product ID, name, and brand before saving.");
      return;
    }
    if (productDraft.price <= 0) {
      setError("The product price must be greater than zero.");
      return;
    }
    if (products.some((product) => product.id === id && product.id !== editingId)) {
      setError("That product ID already exists. Use a different ID.");
      return;
    }

    const nextProduct: Product = {
      ...productDraft,
      id,
      name: productDraft.name.trim(),
      brand: productDraft.brand.trim(),
      packSize: productDraft.packSize.trim(),
      subtitle: productDraft.subtitle.trim(),
      categoryLabel: CATEGORIES.find((category) => category.slug === productDraft.category)?.name || productDraft.categoryLabel,
      image: productDraft.image.trim(),
      price: Number(productDraft.price),
      originalPrice:
        productDraft.originalPrice && productDraft.originalPrice > 0
          ? Number(productDraft.originalPrice)
          : undefined,
      popularity: Math.max(0, Math.min(100, Number(productDraft.popularity) || 0)),
    };

    if (editingId) {
      updateProducts(products.map((product) => (product.id === editingId ? nextProduct : product)));
      showNotice("Product updated on this device.");
    } else {
      updateProducts([nextProduct, ...products]);
      showNotice("Product added to the catalog on this device.");
    }
    setEditingId(nextProduct.id);
    setProductDraft(nextProduct);
  };

  const deleteProduct = (product: Product) => {
    if (!window.confirm(`Remove ${product.name} from the catalog?`)) return;
    updateProducts(products.filter((item) => item.id !== product.id));
    if (editingId === product.id) {
      setEditingId(null);
      setProductDraft(EMPTY_PRODUCT);
    }
    showNotice("Product removed from this device.");
  };

  const saveSettings = (event: React.FormEvent) => {
    event.preventDefault();
    const areas = areasText
      .split(/[\n,]/)
      .map((area) => area.trim())
      .filter(Boolean);
    if (!settingsDraft.name.trim() || !settingsDraft.whatsappNumber.trim()) {
      setError("Store name and WhatsApp number are required.");
      return;
    }
    if (settingsDraft.minOrderAmount < 0 || settingsDraft.freeDeliveryThreshold < 0) {
      setError("Delivery amounts cannot be negative.");
      return;
    }
    updateConfig({
      ...settingsDraft,
      name: settingsDraft.name.trim(),
      tagline: settingsDraft.tagline.trim(),
      whatsappNumber: settingsDraft.whatsappNumber.replace(/\D/g, ""),
      deliveryAreas: areas.length ? areas : ["Al Khobar", "Dammam"],
      minOrderAmount: Number(settingsDraft.minOrderAmount),
      freeDeliveryThreshold: Number(settingsDraft.freeDeliveryThreshold),
      branches: settingsDraft.branches.map((branch) => ({ ...branch })),
    });
    showNotice("Store settings saved on this device.");
  };

  const updateBranch = (index: number, field: keyof StoreBranch, value: string) => {
    setSettingsDraft((current) => ({
      ...current,
      branches: current.branches.map((branch, branchIndex) =>
        branchIndex === index ? { ...branch, [field]: value } : branch
      ),
    }));
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importStoreData(file);
      showNotice("Catalog backup imported on this device.");
      setSettingsDraft(cloneConfig(imported.config));
      setAreasText(imported.config.deliveryAreas.join("\n"));
    } catch (importError) {
      setError(importError instanceof Error ? importError.message : "Could not import that file.");
    }
    event.target.value = "";
  };

  const resetCatalog = () => {
    if (!window.confirm("Reset products and settings to the original catalog?")) return;
    resetStoreData();
    setProductDraft(EMPTY_PRODUCT);
    setEditingId(null);
    setSettingsDraft(cloneConfig(STORE_CONFIG));
    setAreasText(STORE_CONFIG.deliveryAreas.join("\n"));
    showNotice("Original catalog restored on this device.");
  };

  return (
    <div className="min-h-screen bg-surface-container-low px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-5 rounded-3xl bg-surface-container-lowest p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-on-primary">
                <Store className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">PINAS SUPERMARKET</p>
                <h1 className="text-2xl font-extrabold tracking-tight text-on-surface">Store admin</h1>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-surface-container-low px-4 py-2.5 text-xs font-extrabold text-on-surface hover:bg-surface-container-high"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to storefront
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-tertiary/30 bg-tertiary-fixed/30 px-4 py-3 text-xs leading-relaxed text-on-surface">
            <strong>Browser-only editor:</strong> changes are saved in this browser so you can preview and manage the catalog here. They are not yet shared with other visitors or devices. A database connection is needed for a multi-device production admin.
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-surface-container-high/60 pt-4">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold transition ${activeTab === "products" ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"}`}
            >
              <PackagePlus className="h-4 w-4" />
              Products ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("settings")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold transition ${activeTab === "settings" ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"}`}
            >
              <Settings2 className="h-4 w-4" />
              Store settings
            </button>
            <div className="ml-auto flex flex-wrap gap-2">
              <button type="button" onClick={exportStoreData} className="admin-secondary-button">
                <Download className="h-4 w-4" /> Export backup
              </button>
              <label className="admin-secondary-button cursor-pointer">
                <Upload className="h-4 w-4" /> Import backup
                <input type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
              </label>
              <button type="button" onClick={resetCatalog} className="admin-secondary-button text-primary">
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>
        </header>

        {(notice || error) && (
          <div className={`mt-5 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${error ? "bg-primary/10 text-primary" : "bg-secondary-container text-on-secondary-container"}`}>
            {error ? <span>!</span> : <Check className="h-4 w-4" />}
            {error || notice}
          </div>
        )}

        {activeTab === "products" ? (
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_440px]">
            <section className="rounded-3xl bg-surface-container-lowest p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">Catalog editor</p>
                  <h2 className="mt-1 text-xl font-extrabold text-on-surface">Your products</h2>
                </div>
                <button type="button" onClick={startNewProduct} className="admin-primary-button">
                  <PackagePlus className="h-4 w-4" /> Add product
                </button>
              </div>

              <div className="relative mb-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products or brands" className={`${inputClass} pl-10`} />
              </div>

              <div className="flex flex-col gap-2">
                {filteredProducts.map((product) => (
                  <div key={product.id} className={`flex items-center gap-3 rounded-2xl border p-3 transition ${editingId === product.id ? "border-primary bg-primary/5" : "border-surface-container-high/60 bg-surface-container-low/40"}`}>
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-container-high">
                      <ProductImage src={product.image} alt={product.name} label={product.brand} className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-on-surface">{product.name}</p>
                      <p className="truncate text-xs text-on-surface-variant">{product.brand} • {product.packSize} • {config.currency} {product.price.toFixed(2)}</p>
                      <span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${product.inStock ? "bg-secondary-container text-on-secondary-container" : "bg-primary/10 text-primary"}`}>{product.inStock ? "In stock" : "Out of stock"}</span>
                    </div>
                    <button type="button" onClick={() => startEditProduct(product)} aria-label={`Edit ${product.name}`} className="admin-icon-button"><Edit3 className="h-4 w-4" /></button>
                    <button type="button" onClick={() => deleteProduct(product)} aria-label={`Delete ${product.name}`} className="admin-icon-button text-primary hover:bg-primary/10"><Trash2 className="h-4 w-4" /></button>
                  </div>
                ))}
                {filteredProducts.length === 0 && <p className="rounded-2xl bg-surface-container-low p-6 text-center text-sm font-semibold text-on-surface-variant">No products match your search.</p>}
              </div>
            </section>

            <form onSubmit={saveProduct} className="rounded-3xl bg-surface-container-lowest p-5 shadow-sm sm:p-7">
              <div className="mb-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Product details</p>
                <h2 className="mt-1 text-xl font-extrabold text-on-surface">{editingId ? "Edit product" : "Add a product"}</h2>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <Field label="Product ID" hint="Unique letters, numbers, and dashes.">
                  <input className={inputClass} value={productDraft.id} onChange={(event) => setProductDraft((current) => ({ ...current, id: event.target.value }))} />
                </Field>
                <Field label="Product name"><input className={inputClass} value={productDraft.name} onChange={(event) => setProductDraft((current) => ({ ...current, name: event.target.value }))} /></Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Brand"><input className={inputClass} value={productDraft.brand} onChange={(event) => setProductDraft((current) => ({ ...current, brand: event.target.value }))} /></Field>
                  <Field label="Pack size"><input className={inputClass} value={productDraft.packSize} onChange={(event) => setProductDraft((current) => ({ ...current, packSize: event.target.value }))} /></Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Category">
                    <select className={inputClass} value={productDraft.category} onChange={(event) => setProductDraft((current) => ({ ...current, category: event.target.value as CategorySlug }))}>
                      {CATEGORIES.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}
                    </select>
                  </Field>
                  <Field label="Price"><input className={inputClass} type="number" min="0" step="0.01" value={productDraft.price} onChange={(event) => setProductDraft((current) => ({ ...current, price: Number(event.target.value) }))} /></Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Original price" hint="Optional sale price."><input className={inputClass} type="number" min="0" step="0.01" value={productDraft.originalPrice ?? ""} onChange={(event) => setProductDraft((current) => ({ ...current, originalPrice: event.target.value ? Number(event.target.value) : undefined }))} /></Field>
                  <Field label="Popularity" hint="0–100 for sorting."><input className={inputClass} type="number" min="0" max="100" step="1" value={productDraft.popularity} onChange={(event) => setProductDraft((current) => ({ ...current, popularity: Number(event.target.value) }))} /></Field>
                </div>
                <Field label="Image URL" hint="Use a direct, publicly accessible image URL."><input className={inputClass} type="url" value={productDraft.image} onChange={(event) => setProductDraft((current) => ({ ...current, image: event.target.value }))} /></Field>
                <Field label="Short description"><textarea className={`${inputClass} min-h-20 resize-y`} value={productDraft.subtitle} onChange={(event) => setProductDraft((current) => ({ ...current, subtitle: event.target.value }))} /></Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Badge text"><input className={inputClass} value={productDraft.badge || ""} onChange={(event) => setProductDraft((current) => ({ ...current, badge: event.target.value || undefined }))} /></Field>
                  <Field label="Badge color"><select className={inputClass} value={productDraft.badgeVariant || ""} onChange={(event) => setProductDraft((current) => ({ ...current, badgeVariant: event.target.value ? event.target.value as Product["badgeVariant"] : undefined }))}><option value="">Default</option><option value="red">Red</option><option value="green">Green</option><option value="yellow">Yellow</option><option value="frozen">Frozen</option></select></Field>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-surface-container-low p-4 text-xs font-bold text-on-surface">
                  {(["inStock", "isFeatured", "isBestseller", "isPromo", "isNew"] as const).map((field) => (
                    <label key={field} className="flex items-center gap-2">
                      <input type="checkbox" checked={Boolean(productDraft[field])} onChange={(event) => setProductDraft((current) => ({ ...current, [field]: event.target.checked }))} className="h-4 w-4 accent-primary" />
                      {field === "inStock" ? "In stock" : field === "isFeatured" ? "Featured" : field === "isBestseller" ? "Bestseller" : field === "isPromo" ? "Promotion" : "New arrival"}
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="submit" className="admin-primary-button"><Check className="h-4 w-4" /> {editingId ? "Save changes" : "Add product"}</button>
                <button type="button" onClick={() => { setEditingId(null); setProductDraft(EMPTY_PRODUCT); }} className="admin-secondary-button">Clear form</button>
              </div>
            </form>
          </div>
        ) : (
          <form onSubmit={saveSettings} className="mt-5 rounded-3xl bg-surface-container-lowest p-5 shadow-sm sm:p-7">
            <div className="mb-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">Store profile</p>
              <h2 className="mt-1 text-xl font-extrabold text-on-surface">Store settings</h2>
              <p className="mt-1 text-sm text-on-surface-variant">These values appear in the header, footer, order flow, and delivery notices.</p>
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <Field label="Store name"><input className={inputClass} value={settingsDraft.name} onChange={(event) => setSettingsDraft((current) => ({ ...current, name: event.target.value }))} /></Field>
              <Field label="Currency"><input className={inputClass} value={settingsDraft.currency} onChange={(event) => setSettingsDraft((current) => ({ ...current, currency: event.target.value }))} /></Field>
              <Field label="Tagline"><input className={inputClass} value={settingsDraft.tagline} onChange={(event) => setSettingsDraft((current) => ({ ...current, tagline: event.target.value }))} /></Field>
              <Field label="Opening hours"><input className={inputClass} value={settingsDraft.hours} onChange={(event) => setSettingsDraft((current) => ({ ...current, hours: event.target.value }))} /></Field>
              <Field label="WhatsApp number" hint="Country code only, without + or spaces."><input className={inputClass} value={settingsDraft.whatsappNumber} onChange={(event) => setSettingsDraft((current) => ({ ...current, whatsappNumber: event.target.value }))} /></Field>
              <Field label="WhatsApp display number"><input className={inputClass} value={settingsDraft.whatsappDisplay} onChange={(event) => setSettingsDraft((current) => ({ ...current, whatsappDisplay: event.target.value }))} /></Field>
              <Field label="Minimum order"><input className={inputClass} type="number" min="0" step="1" value={settingsDraft.minOrderAmount} onChange={(event) => setSettingsDraft((current) => ({ ...current, minOrderAmount: Number(event.target.value) }))} /></Field>
              <Field label="Free delivery threshold"><input className={inputClass} type="number" min="0" step="1" value={settingsDraft.freeDeliveryThreshold} onChange={(event) => setSettingsDraft((current) => ({ ...current, freeDeliveryThreshold: Number(event.target.value) }))} /></Field>
              <Field label="Delivery areas" hint="One area per line or comma-separated."><textarea className={`${inputClass} min-h-28 resize-y`} value={areasText} onChange={(event) => setAreasText(event.target.value)} /></Field>
            </div>

            <div className="mt-7 border-t border-surface-container-high/60 pt-6">
              <div className="mb-4 flex items-center justify-between gap-3"><div><h3 className="text-base font-extrabold text-on-surface">Branches</h3><p className="text-xs text-on-surface-variant">Update the locations shown on the storefront.</p></div></div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {settingsDraft.branches.map((branch, index) => (
                  <div key={index} className="rounded-2xl bg-surface-container-low p-4">
                    <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-primary">Branch {index + 1}</p>
                    <div className="grid gap-3">
                      <Field label="Name"><input className={inputClass} value={branch.name} onChange={(event) => updateBranch(index, "name", event.target.value)} /></Field>
                      <Field label="Address"><input className={inputClass} value={branch.address} onChange={(event) => updateBranch(index, "address", event.target.value)} /></Field>
                      <Field label="Note"><input className={inputClass} value={branch.note} onChange={(event) => updateBranch(index, "note", event.target.value)} /></Field>
                      <Field label="Branch hours"><input className={inputClass} value={branch.hours} onChange={(event) => updateBranch(index, "hours", event.target.value)} /></Field>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button type="submit" className="admin-primary-button mt-6"><Check className="h-4 w-4" /> Save store settings</button>
          </form>
        )}
      </div>
    </div>
  );
}
