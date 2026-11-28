export type StoreBranch = {
  name: string;
  address: string;
  note: string;
  hours: string;
};

export type StoreConfig = {
  name: string;
  tagline: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  currency: string;
  minOrderAmount: number;
  freeDeliveryThreshold: number;
  deliveryAreas: string[];
  hours: string;
  branches: StoreBranch[];
};

export const STORE_CONFIG: StoreConfig = {
  name: "PINAS SUPERMARKET",
  tagline: "Lasa ng Tahanan, Diretso sa Pinto Mo.",
  whatsappNumber: "966550602950",
  whatsappDisplay: "+966 55 060 2950",
  currency: "SAR",
  minOrderAmount: 100,
  freeDeliveryThreshold: 200,
  deliveryAreas: ["Al Khobar", "Dammam"],
  hours: "8:00 AM - 11:30 PM (Daily)",
  branches: [
    {
      name: "Al Khobar Main Branch",
      address: "Prince Nayef St, Al Khobar Shamalia, Al Khobar, Saudi Arabia",
      note: "Self-Pickup Ready in 20 min",
      hours: "Open 8AM - 11:30PM",
    },
    {
      name: "Dammam Central Hub",
      address: "11th Street, Al Adamah, Dammam, Saudi Arabia",
      note: "Direct Hub Delivery Dispatch",
      hours: "Open 8AM - 11:30PM",
    },
  ],
};

export const KHOBAR_DAMMAM_DISTRICTS = [
  { city: "Al Khobar", label: "Al Thuqbah (Street 10 / 15 / 20)", value: "Thuqbah, St. 10" },
  { city: "Al Khobar", label: "Al Khobar Al Shamalia (Prince Nayef / King Fahd)", value: "Al Khobar Shamalia" },
  { city: "Al Khobar", label: "Al Khobar Al Janubia (Bayoniah)", value: "Al Khobar Janubia" },
  { city: "Al Khobar", label: "Al Rakah Al Janubiyah (Near Aramco / KFUPM)", value: "Al Rakah Al Janubiyah" },
  { city: "Al Khobar", label: "Al Ulaya (Near Mall of Dhahran)", value: "Al Ulaya (Khobar)" },
  { city: "Al Khobar", label: "Corniche / Al Hizam Al Thahabi", value: "Khobar Corniche" },
  { city: "Dammam", label: "Dammam - Al Adamah (Near 11th Street)", value: "Dammam - Al Adamah" },
  { city: "Dammam", label: "Dammam - Al Jalawiyah / Market St.", value: "Dammam - Al Jalawiyah" },
  { city: "Dammam", label: "Dammam - Al Faisaliyah", value: "Dammam - Al Faisaliyah" },
  { city: "Dammam", label: "Dammam - Al Shati Ash Sharqi (Corniche)", value: "Dammam - Al Shati" },
  { city: "Dammam", label: "Dammam - Al Danah / Al Mazruiyah", value: "Dammam - Al Danah" },
] as const;

export function buildWhatsAppUrl(message: string, whatsappNumber = STORE_CONFIG.whatsappNumber): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
