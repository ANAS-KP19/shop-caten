"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Home,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Store,
  User,
  Zap,
} from "lucide-react";
import { useOrderList } from "@/context/OrderListContext";
import { buildWhatsAppUrl, KHOBAR_DAMMAM_DISTRICTS } from "@/lib/constants";
import { useStoreData } from "@/context/StoreDataContext";
import { WhatsAppIcon } from "@/components/BrandIcons";

type CityOption = "Al Khobar" | "Dammam";
type PaymentPreference = "Cash on Delivery" | "Mada Card on Delivery";

export default function WhatsAppOrderPage() {
  const { config } = useStoreData();
  const {
    selectedItems,
    totalUniqueItems,
    totalPackages,
    estimatedSubtotal,
    meetsMinimumOrder,
    remainingForMinimum,
    hasHydrated,
  } = useOrderList();

  const [customerName, setCustomerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [city, setCity] = useState<CityOption>("Al Khobar");
  const [district, setDistrict] = useState("Thuqbah, St. 10");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentPreference, setPaymentPreference] = useState<PaymentPreference>("Cash on Delivery");
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const cityDistricts = useMemo(
    () => KHOBAR_DAMMAM_DISTRICTS.filter((d) => d.city === city),
    [city]
  );

  const handleCityChange = (nextCity: CityOption) => {
    setCity(nextCity);
    const firstMatch = KHOBAR_DAMMAM_DISTRICTS.find((d) => d.city === nextCity);
    if (firstMatch) {
      setDistrict(firstMatch.value);
    }
  };

  const formattedMessage = useMemo(() => {
    const cleanName = customerName.trim() || "[Customer Name]";
    const cleanPhone = contactNumber.trim()
      ? `+966 ${contactNumber.trim().replace(/^(\+966|00966)/, "").trim()}`
      : "[Contact Number]";
    const cleanAddr = deliveryAddress.trim() || "[Building / Street / Flat]";
    const cleanNotes = notes.trim() || "None";

    const itemLines =
      selectedItems.length > 0
        ? selectedItems
            .map(
              ({ product, quantity, lineTotal }, idx) =>
                `${idx + 1}. ${product.name} (${product.packSize}) x${quantity} - SAR ${lineTotal.toFixed(
                  2
                )}`
            )
            .join("\n")
        : "(No items selected yet)";

    return `🇵🇭 *PINAS SUPERMARKET - ORDER REQUEST*
----------------------------------------
*Customer:* ${cleanName}
*Phone:* ${cleanPhone}
*City:* ${city} (${district})
*Delivery Address:* ${cleanAddr}
*Notes:* ${cleanNotes}
----------------------------------------
*SELECTED ITEMS:*
${itemLines}
----------------------------------------
*Total Packages:* ${totalPackages} pcs (${totalUniqueItems} products)
*Estimated Subtotal:* SAR ${estimatedSubtotal.toFixed(2)}
*Pay on Delivery:* ${paymentPreference}
----------------------------------------
_Please reply to confirm stock availability and delivery time in ${city}._`;
  }, [
    customerName,
    contactNumber,
    city,
    district,
    deliveryAddress,
    notes,
    selectedItems,
    totalPackages,
    totalUniqueItems,
    estimatedSubtotal,
    paymentPreference,
  ]);

  const canDispatch =
    selectedItems.length > 0 &&
    meetsMinimumOrder &&
    customerName.trim().length >= 2 &&
    contactNumber.trim().length >= 8 &&
    deliveryAddress.trim().length >= 5;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      setFormError("Please select at least one product from the catalog first.");
      return;
    }
    if (!meetsMinimumOrder) {
      setFormError(
        `Minimum order is ${config.currency} ${config.minOrderAmount}. Please add ${config.currency} ${remainingForMinimum.toFixed(
          2
        )} more in items.`
      );
      return;
    }
    if (!customerName.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (contactNumber.trim().length < 8) {
      setFormError("Please enter a valid Saudi contact number.");
      return;
    }
    if (deliveryAddress.trim().length < 5) {
      setFormError("Please enter your street, building, or flat delivery address.");
      return;
    }

    setFormError(null);
    const url = buildWhatsAppUrl(formattedMessage, config.whatsappNumber);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Top Banner & Stepper */}
      <div className="relative overflow-hidden bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container-high/50 p-6 sm:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-extrabold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>WhatsApp Order Request • No Online Payment</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight leading-tight">
              Send Order Request via WhatsApp
            </h1>
            <p className="text-sm text-on-surface-variant mt-2">
              Enter your name, contact number, and Al Khobar or Dammam delivery address. Submitting
              will generate your itemized order request and open WhatsApp to send directly to{" "}
              <strong className="text-on-surface">{config.whatsappDisplay}</strong>.
            </p>
          </div>

          <div className="bg-surface-container-low p-4 sm:p-5 rounded-2xl shrink-0 lg:w-96 border border-surface-container-high/50">
            <div className="flex items-center justify-between gap-2">
              <Link href="/catalog" className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-secondary uppercase">Step 1</span>
                  <span className="text-xs font-bold text-on-surface">Catalog</span>
                </div>
              </Link>
              <div className="h-0.5 flex-1 bg-secondary rounded-full" />
              <Link href="/selected-items" className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-secondary uppercase">Step 2</span>
                  <span className="text-xs font-bold text-on-surface">Items</span>
                </div>
              </Link>
              <div className="h-0.5 flex-1 bg-primary rounded-full" />
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-extrabold shadow-sm">
                  3
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-primary uppercase">Step 3</span>
                  <span className="text-xs font-extrabold text-primary">WhatsApp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimum Order / Empty Warning */}
      {hasHydrated && (!meetsMinimumOrder || selectedItems.length === 0) && (
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-error-container text-on-error-container border border-error/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-error shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-extrabold">
                {selectedItems.length === 0
                  ? "Your selected items list is empty"
                  : `Minimum order is ${config.currency} ${config.minOrderAmount}.00 (Current: ${config.currency} ${estimatedSubtotal.toFixed(
                      2
                    )})`}
              </h2>
              <p className="text-xs mt-0.5">
                {selectedItems.length === 0
                  ? "Browse our product catalog and select groceries before sending a WhatsApp order request."
                  : `Please add SAR ${remainingForMinimum.toFixed(
                      2
                    )} more in groceries to unlock WhatsApp dispatch.`}
              </p>
            </div>
          </div>
          <Link
            href="/catalog"
            className="px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors shrink-0"
          >
            Add Items from Catalog →
          </Link>
        </div>
      )}

      {/* Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Customer Details Form */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container-high/50 p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-surface-container-low">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-primary" />
                <h2 className="text-lg sm:text-xl font-extrabold text-on-surface">
                  Customer &amp; Delivery Details
                </h2>
              </div>
              <span className="text-[11px] font-bold text-on-surface-variant bg-surface-container px-2.5 py-1 rounded-full">
                No login required
              </span>
            </div>

            <form onSubmit={handleSendWhatsApp} className="flex flex-col gap-5">
              {/* Customer Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="customerName"
                  className="text-xs font-bold text-on-surface flex items-center justify-between"
                >
                  <span>
                    Customer Name <span className="text-primary">*</span>
                  </span>
                  <span className="font-normal text-on-surface-variant">e.g. Maria Santos</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              {/* Contact Number */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contactNumber"
                  className="text-xs font-bold text-on-surface flex items-center justify-between"
                >
                  <span>
                    Contact Number (WhatsApp / Mobile) <span className="text-primary">*</span>
                  </span>
                  <span className="text-secondary font-bold">Saudi Mobile</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-2.5 bg-surface-container-high rounded-xl text-on-surface text-xs font-extrabold shrink-0">
                    🇸🇦 +966
                  </div>
                  <div className="relative flex-1">
                    <Smartphone className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="contactNumber"
                      type="tel"
                      required
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="05X XXX XXXX"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery City */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-on-surface">
                  Delivery City <span className="text-primary">*</span>
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(["Al Khobar", "Dammam"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleCityChange(option)}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl text-sm font-extrabold transition-all cursor-pointer ${
                        city === option
                          ? "bg-primary text-on-primary shadow-sm"
                          : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                      <span>{option}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* District */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="district" className="text-xs font-bold text-on-surface">
                  District / Area <span className="text-primary">*</span>
                </label>
                <select
                  id="district"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all cursor-pointer"
                >
                  {cityDistricts.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Address */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="deliveryAddress" className="text-xs font-bold text-on-surface">
                  Delivery Address (Street / Building / Flat) <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <Home className="w-4 h-4 text-outline absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    id="deliveryAddress"
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="e.g. Street 10, Building 14, Flat 3, near mosque/landmark"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="notes"
                  className="text-xs font-bold text-on-surface flex items-center justify-between"
                >
                  <span>Delivery Notes or Special Requests</span>
                  <span className="font-normal text-on-surface-variant">Optional</span>
                </label>
                <div className="relative">
                  <Edit3 className="w-4 h-4 text-outline absolute left-3.5 top-3 pointer-events-none" />
                  <textarea
                    id="notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Deliver after 5:00 PM; call upon arrival"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-sm outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all resize-none"
                  />
                </div>
              </div>

              {/* Pay on Delivery Preference (No Online Payment) */}
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-on-surface">
                    Pay Upon Delivery (No Online Payment)
                  </span>
                  <span className="text-[11px] font-bold text-secondary flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Pay driver at door
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(["Cash on Delivery", "Mada Card on Delivery"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentPreference(method)}
                      className={`flex flex-col items-start p-3.5 rounded-xl text-left transition-all cursor-pointer border ${
                        paymentPreference === method
                          ? "bg-secondary-container text-on-secondary-container border-secondary"
                          : "bg-surface-container-low text-on-surface border-transparent hover:bg-surface-container-high"
                      }`}
                    >
                      <span className="text-xs font-extrabold">{method}</span>
                      <span className="text-[11px] opacity-80 mt-0.5">
                        {method === "Cash on Delivery"
                          ? "Pay SAR to our rider on arrival"
                          : "Driver brings portable Mada POS"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Summary Recap */}
              <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2.5 border border-surface-container-high/50">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-on-surface-variant font-semibold">Selected Items</span>
                  <span className="font-bold text-on-surface">
                    {totalUniqueItems} products ({totalPackages} pcs)
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-on-surface-variant font-semibold">Estimated Total</span>
                  <span className="text-base font-extrabold text-primary">
                    SAR {estimatedSubtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-on-surface-variant font-semibold">
                    Minimum Order ({config.currency} {config.minOrderAmount})
                  </span>
                  {meetsMinimumOrder ? (
                    <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-bold text-[11px]">
                      Met ✓
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-bold text-[11px]">
                      Need SAR {remainingForMinimum.toFixed(2)} more
                    </span>
                  )}
                </div>
              </div>

              {formError && (
                <div className="p-3 rounded-xl bg-error-container text-on-error-container text-xs font-bold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                className={`w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl text-sm font-extrabold shadow-lg transition-all cursor-pointer ${
                  canDispatch
                    ? "bg-[#25D366] hover:bg-[#1EBE5D] text-white"
                    : "bg-secondary text-on-secondary hover:bg-secondary/90"
                }`}
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>SEND ORDER REQUEST VIA WHATSAPP</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-[11px] font-semibold text-on-surface-variant flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-secondary" />
                Opens WhatsApp directly to {config.whatsappDisplay} • No online payment or
                login
              </p>
            </form>
          </div>
        </div>

        {/* RIGHT: Live WhatsApp Preview */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
          <div className="bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden border border-surface-container-high/50">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary">
                    <Store className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#075E54]" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-extrabold">PINAS Supermarket KSA</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                  </div>
                  <span className="text-[11px] text-emerald-100">
                    {config.whatsappDisplay} • Online
                  </span>
                </div>
              </div>
            </div>

            {/* Chat Window */}
            <div className="p-4 sm:p-5 flex flex-col gap-3 bg-[#EFEAE2] min-h-[380px]">
              <div className="self-center bg-[#FFEECD] text-[#54656F] px-3 py-1 rounded-md text-[11px] font-semibold text-center">
                Live WhatsApp Order Request Preview
              </div>

              <div className="self-end max-w-[95%] bg-[#E7FFDB] text-[#111B21] rounded-2xl rounded-tr-none p-3.5 shadow-sm">
                <pre className="font-mono text-[11px] sm:text-xs leading-relaxed whitespace-pre-wrap break-words text-slate-800">
                  {formattedMessage}
                </pre>
              </div>

              <div className="self-start max-w-[85%] bg-white text-[#111B21] rounded-2xl rounded-tl-none p-3 shadow-sm">
                <span className="text-[11px] font-extrabold text-primary block mb-0.5">
                  PINAS Dispatcher
                </span>
                <p className="text-xs text-[#3b4a54]">
                  Mabuhay po! Once you send this message on WhatsApp, our Al Khobar / Dammam team
                  will confirm your stock and delivery rider right away.
                </p>
              </div>
            </div>

            {/* Copy Tray */}
            <div className="bg-[#F0F2F5] px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="text-on-surface-variant font-semibold">
                Synced with your form &amp; items
              </span>
              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-bold transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? "Copied!" : "Copy Message"}</span>
              </button>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-surface-container-high/50 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="text-xs text-on-surface-variant">
              <p className="font-extrabold text-on-surface">Need help with your order?</p>
              <p>
                Call or WhatsApp{" "}
                <a
                  href={`tel:+${config.whatsappNumber}`}
                  className="text-primary font-bold hover:underline"
                >
                  {config.whatsappDisplay}
                </a>{" "}
                  daily ({config.hours}).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
