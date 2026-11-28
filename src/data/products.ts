export type CategorySlug =
  | "rice-grains"
  | "noodles-soups"
  | "canned-goods"
  | "sauces-condiments"
  | "snacks-sweets"
  | "frozen-meats"
  | "fresh-produce"
  | "cosmetics-care";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  itemCountLabel: number;
  image: string;
  accentBg: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  packSize: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  badgeVariant?: "red" | "green" | "yellow" | "frozen";
  subtitle: string;
  inStock: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isPromo?: boolean;
  isNew?: boolean;
  popularity: number;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "rice-grains",
    name: "Rice & Grains",
    shortName: "Rice & Grains",
    description: "Sinandomeng, Jasmine, Dinorado, Malagkit & specialty rice",
    itemCountLabel: 24,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDRm_s1u5OdOhvDtU8kreSDU4MSDsK8-BInebLxgd4RcHDm0DiYxPFgNIwFbf8VHiiCoBkQJyjy5WrEuJ8axbYjNTVe4viUceZExv60HpMGXiIQnanQT0zO4o4kFf9oiVg8sVlcp3l0RgV2Tv3rGVzxIbJpidtiocNYpPX3OnDTd3dh61ozdIL_hqlsjxlxGZKJ-FJhFIXahGzJ2bafFSKsnXT9QZQv5YqNni5R6Ro",
    accentBg: "bg-amber-50",
  },
  {
    slug: "noodles-soups",
    name: "Noodles & Instant Soups",
    shortName: "Noodles & Soups",
    description: "Pancit Canton, La Paz Batchoy, Sotanghon, Mami",
    itemCountLabel: 32,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDiDdJIDJQZi4H6CnfOkR0EpPgEG4G0zjP4g7hSYYQ0DPH4CWiy1Jdrc4YIXiRWNSNfNu5pYvZTZw54G1YK6GZyaZDV2aM7BKhSe3pUVcXuA8ETX_rr0aT6x-WOsvaAb5a1uE9eW_BB28TRfgyDm6SvmnmhbIEEeiehKs7WihP_EC22xuVlyUfIJW4yy1mGJ9hVCKcbW-0B-qjKJAtEMMCMeSOz-LX5aDUNqBR4vSw",
    accentBg: "bg-emerald-50",
  },
  {
    slug: "canned-goods",
    name: "Canned & Preserved",
    shortName: "Canned Goods",
    description: "Corned Beef, Sardines, Century Tuna, Meat Loaf",
    itemCountLabel: 28,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCH_Bv2m0NV7W9JHCbMOIcZKcx4Ho4e6f7Lles9LCpGLiSFsA_8y5bPRjEi3qq94tvG4NlF9_PueP_rOGJFd-GwUy9F_q3RduUc3RKnLXeW-IHYf2Gkc3HaXwMjbEalYiA1YCEuN7wozsF9At1qKapGYr8CjixLMgxllcYmZIPZAIP38LNxjlJMQ7RWvdejbTDY7Q97IU30UBeA7SSFH8YuZTzTTFcxW_H0iHeXMag",
    accentBg: "bg-rose-50",
  },
  {
    slug: "sauces-condiments",
    name: "Sauces & Condiments",
    shortName: "Sauces & Mixes",
    description: "Soy Sauce, Vinegar, Bagoong, Sinigang & Recipe Mixes",
    itemCountLabel: 35,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAKy9Jz7pgh2otzmWBSwNzYBOE1lmK0Zb4r4OS_I1m75Vutj9laIPB42GApLunmdZSUU7cklb-u6h0lkIcqZBLYGufxcbredjhMlJb7h9cA80tx4mnbaZhtX10L_XcA_ITonUF1aYU_GiSkZwplAmLhqb-rbN2mNCV7zYwsndU3kojnj0BjJDLmOj8noMV6ax3Hsd2sXnujvyig747yPbuukET5eCR3b-MTAsvWQWM",
    accentBg: "bg-orange-50",
  },
  {
    slug: "snacks-sweets",
    name: "Snacks & Sweets",
    shortName: "Snacks & Sweets",
    description: "Polvoron, Chicharon, Dried Mangoes, Piattos, Oishi",
    itemCountLabel: 40,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEZA_pF7jhWmVsfn97i0jMqAHHzzpVHO2MoT3_-RoMsueaL7mGWv3hYZjpq7dWK-ir2ACoF4lG80hlFtQWMinLluqNc_hpEk9sQLlplpWCiCtGj3xopysxj14U3DL07EISd1TfFEaJK7fp9AOaIQWm47FWVsRDdL5N3-uRi-VlyEkT8kxKMPtghxWXUW7JbHaAguNxOVjA7Sk4PdkPt3u-UKLR5_h_rW-leaiMInc",
    accentBg: "bg-yellow-50",
  },
  {
    slug: "frozen-meats",
    name: "Frozen & Meat Delights",
    shortName: "Frozen & Meat",
    description: "Hotdogs, Tocino, Longganisa, Bangus, Lumpia",
    itemCountLabel: 18,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASFcT3YrOq1CK4M1uOo3ssYYrWcHfeGmPQiyKfacFPf43WRIceem7iBC25AQGFTqu-QkHHkzbCZg64md0o2UeRE4qyHRmsjMmlEqPKvaJeD46WaOUtcck7AgzAB1X9kHZLvblKzB5qDC-sJ6LSR8Qfv2o6fFM8ozh393oTOjdrl-Zx9bxBfBTx6E5PfzS_t66GFtxUYMAQR6RhToaf6bxlo0n-3Qspwu7-_gHuio8",
    accentBg: "bg-sky-50",
  },
  {
    slug: "fresh-produce",
    name: "Fresh Asian Veg & Spices",
    shortName: "Fresh Produce",
    description: "Kangkong, Sitaw, Ampalaya, Calamansi, Garlic, Ginger",
    itemCountLabel: 16,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWjWlyJRUMNQ7G8quiG5mjcWmhIyHM40lmNtfb5nu6UOfUDsS4Wr6QjrHbumnFRR4TTlkOBnc7I-CZYujcBf_QcMH867WonZQT4euK3bVkr524cJOsmQ3bXCL1yHT76DjU-78QUCkQYyf4xu_elAqyIOohaREr_ZECc5Y8N-LNUdt0SHwND4Oc6UWKN5TEgVfXdx31DQUlRnxilCLilM3WwpXMPGy1LIuyhksYh00",
    accentBg: "bg-lime-50",
  },
  {
    slug: "cosmetics-care",
    name: "Cosmetics & Personal Care",
    shortName: "Cosmetics & Care",
    description: "Silka, Kojie San, Maxi-Peel, Eskinol & whitening soaps",
    itemCountLabel: 14,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqsE6aZ2N3S4ACn20ZrivQbdvvF7MzpgWm20s4jnzgwMoqr_XxVwijzFeqRQQVJ7fojyagabcBiTYYj91O7R3LVaO29-X7OggWl5B870m4TFksts6tIFJ2Zx710YIAl5kNHwV-eNF5KTSN_MRqY1Mkk-qTDUyuFhCUKu0_40AdGVROlJwPZgODFtBgV7N7e6xtjgQ-dFxtlWUA4UyFTX6TTGn4oo11pY79GUDGmzE",
    accentBg: "bg-pink-50",
  },
];

export const HERO_BANNER_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA4epwKvJ87wb6bLUQjvaYBEhrQw0oSv3_BpAEGsD3e7NCm7QcKDKMxwFx_uIpOBT0rxiQ_i4yHfxZYBaWvEY78w9v5Uad0s1gF4zOL3hixH1THOTCiT2W8EyX-TaDliq6kTJrfaoKp4kr47q7zS56gxzxU-3J8yZn_IN9eujIGiPvGCGexLOOP8Ne9vZht3DYcLcKrucJ5DmG8_e90VsaiLjkW7z3RhiLH8Hr-fnM";

export const STORE_SHELF_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBoQfWGEDhY3taNGqYthZ6OPYZruLmTyYeZ-HOfZlXcHcmwU3VszW4YYyfHxXQiL1U9eDiOi0gxHzWBJUvOOZiZ3kJ2qSbQ_NyoEN1f40vTZy8QUMb4pyaT7iSel_jYejNyx7MnRIEk9YiayYo0YSTxvkpvfkuLUG6EGKSHeBhEW_qJlucJZ0_sG7SrTYapLyiBNYzycIhLJsJYpmY8dcFUkax3uoKiQxFo8SalxZk";

export const PRODUCTS: Product[] = [
  {
    id: "rice-jasmine-5kg",
    name: "Royal Jasmine Fragrant Rice 5kg",
    brand: "Golden Swan",
    packSize: "5 kg",
    category: "rice-grains",
    categoryLabel: "Rice & Grains",
    price: 30.0,
    originalPrice: 36.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBu9qjhAkCCisJ5GmaKPybeekJlN7U3mm4jRAVn7r3KAk6TIWd3gWAw88N0UsPhyGNRE6OStfGv_JTXO2DCuK5UCxDb9LtvlHDFQk3oumVE5JeyuhtHAgvorHiLsdRvOXFx-8Qn1KiPXGTnHV3m_BHRaZI8iASqcfEPJcqctVtt0lQpgTDb_AfuVgfDkSat5cd-Ux7kU5rzyWPLG4fWzbjVGShK8X-_KPePNX9i5j8",
    badge: "Promo: Save SAR 6",
    badgeVariant: "yellow",
    subtitle: "100% Jasmine Long Grain • Soft & Aromatic",
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    isPromo: true,
    popularity: 99,
  },
  {
    id: "rice-sinandomeng-5kg",
    name: "Milagrosa Sinandomeng Rice Special",
    brand: "Milagrosa",
    packSize: "5 kg",
    category: "rice-grains",
    categoryLabel: "Rice & Grains",
    price: 28.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBn0j_iBVm7rhWkodpcowcpK-ArcXzEa463HXw8Sq-j1odZKIuSds-2gCYNaMA42POx4LBS3OvYTMgZFFd8nlgOtHGLH6Huk4PZEKZEH1ClDwAnNUPDd6HqMnx8qaAW8uYA9pp8jS-HVAM7BqnB0EfJRSgljfyhmLVj4u-u3ieC70WzIFofspVpmWHswwTfPp3KeL0ZL58rY5jnMAsUMNdtv37TmbS0P2iJNrSP2II",
    badge: "Staple",
    badgeVariant: "red",
    subtitle: "Soft, fluffy everyday Filipino table rice",
    inStock: true,
    isBestseller: true,
    popularity: 94,
  },
  {
    id: "rice-dinorado-5kg",
    name: "Premium Dinorado Rice",
    brand: "Golden Swan",
    packSize: "5 kg",
    category: "rice-grains",
    categoryLabel: "Rice & Grains",
    price: 34.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYKTnopQt_dlBllD0n-iAcF7XI2QQfmbDcd7cixagFEebQzAiV8m4DdyCzhb3pNPjwIOnaL6AghxMGSqRZPf3E_7krZycUYOIUG2YOo2MhZpM3_0yWqrpgo6-zM0b8F4pH7KeBwfgGd3-RkYxlNHVu7tbHJGitLvBI7l5hitfvvMgMccttqS2I5nmt0J54W3zS7RwWaOBlStdLqGgsZkzhBjnU9AADny9vkU88eHc",
    subtitle: "Naturally fragrant, slightly sticky grain",
    inStock: true,
    popularity: 85,
  },
  {
    id: "dp-twin-1l",
    name: "Datu Puti Soy Sauce & Vinegar Value Twin Pack",
    brand: "Datu Puti",
    packSize: "1L x 2",
    category: "sauces-condiments",
    categoryLabel: "Sauces & Condiments",
    price: 18.5,
    originalPrice: 21.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAKy9Jz7pgh2otzmWBSwNzYBOE1lmK0Zb4r4OS_I1m75Vutj9laIPB42GApLunmdZSUU7cklb-u6h0lkIcqZBLYGufxcbredjhMlJb7h9cA80tx4mnbaZhtX10L_XcA_ITonUF1aYU_GiSkZwplAmLhqb-rbN2mNCV7zYwsndU3kojnj0BjJDLmOj8noMV6ax3Hsd2sXnujvyig747yPbuukET5eCR3b-MTAsvWQWM",
    badge: "Kabayan Choice",
    badgeVariant: "red",
    subtitle: "Twin Pack (1L Cane Vinegar + 1L Soy Sauce)",
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    isPromo: true,
    popularity: 98,
  },
  {
    id: "dp-vinegar-1l",
    name: "Datu Puti Vinegar (Sukang Maasim)",
    brand: "Datu Puti",
    packSize: "1L",
    category: "sauces-condiments",
    categoryLabel: "Sauces & Condiments",
    price: 6.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB22-bw8DGBu4f6lkFhThkBjUYJjdw0I5syDrAuhJ19cKKUhndKcierfpphz5MUifZ5MJx2MUzu7z-gEGq2uKhtxsdrD_qqEDS2tBzbX6ze7JVgB3CQm0bNElO7gps7jRPdmGdOvulUhIQO5cv3fq3a_OHUJ3m1K_T9g9Z7ijvBgKjPX7IfOHF_czLSqvHHH4Jx9EWjwNmHiN3fhuGEsyG3QV1c4V0xMki2wCrp7DI",
    subtitle: "Classic Filipino cane vinegar for adobo & sawsawan",
    inStock: true,
    popularity: 88,
  },
  {
    id: "ss-soy-1l",
    name: "Silver Swan Special Soy Sauce",
    brand: "Silver Swan",
    packSize: "1L",
    category: "sauces-condiments",
    categoryLabel: "Sauces & Condiments",
    price: 7.25,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDI41810xontw46Z1_m6zyogYt2-b8jhYq2plh-iIRuTdxrECqFoGSf1dNfanzjLdvCP3wA9BTX97g32Pl6HwzEMFqA182QWjeS3oVKteRTtTJhKNAsCYyti98dLoZqsbqsIqu1ndBacmMZvgRg3ZG9ScNVk36ISIswtiyRHbWygBnEsb6JsqwhaevrZrHyVUPXJGd6kBw3w4UXl2hJSKUOzGkCGPX4C5yail5hbz8",
    subtitle: "Rich, savory brewed soy sauce",
    inStock: true,
    popularity: 90,
  },
  {
    id: "ms-sinigang-50g",
    name: "Mama Sita's Sinigang sa Sampalok Mix",
    brand: "Mama Sita's",
    packSize: "50g",
    category: "sauces-condiments",
    categoryLabel: "Sauces & Condiments",
    price: 3.5,
    originalPrice: 4.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQCP-7g5saUUwj1FP67rxOUgY2ZZNjqb9xCYEiiNM6z7pgBzhhaLaU-YH5OkAn0IHM5ygnTZmHebwUY74iEMVpSros0XrtdaFGqJGiy4KopDh2fEiViFP6b11H1XOOZ-PiEroFdLkI-D7-vwGg9rSGY-ydyzHRi0LUQ3cEmARbb8nhj5E-6FE5_1HUycPCidS0VVrFIQwXMD9x5Bj-OA21zHhV66hug9wcXJN79IU",
    badge: "Hot Deal",
    badgeVariant: "yellow",
    subtitle: "Real tamarind sour soup base",
    inStock: true,
    isPromo: true,
    isBestseller: true,
    popularity: 92,
  },
  {
    id: "ms-kare-kare-57g",
    name: "Mama Sita's Kare-Kare Peanut Sauce Mix",
    brand: "Mama Sita's",
    packSize: "57g",
    category: "sauces-condiments",
    categoryLabel: "Sauces & Condiments",
    price: 4.25,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpivjBekCFRW1-bEEmr8qhjdAiVmpErYWAj9reoXpNSqjgdxTDE_QrYsoJmKj5U2S06SH3w0S9JyTD32LDinR8xW_y92GXBLHNHvsF8UwbQ1zOQAHPHF8Y6W1yM9iTX1i9oa0SknOQbdt9Z9QlQ3Oq4Kd5hNVXaWoGPuhBp_6oqB_F5soWtD8pjdE06TE3VPPJUz7DE9NGYhzekLKGizpH2nKTjrxFBgI8I0Dwfko",
    subtitle: "Authentic roasted peanut & annatto mix",
    inStock: true,
    popularity: 80,
  },
  {
    id: "lm-pancit-kalamansi-6pk",
    name: "Lucky Me! Instant Pancit Canton Kalamansi 6-Pack",
    brand: "Lucky Me!",
    packSize: "6 x 80g",
    category: "noodles-soups",
    categoryLabel: "Noodles & Instant Soups",
    price: 14.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBlbnNYUEEuftKgPsZBI2Gn53nEQSLq4XKqks_NyXTOdQq-MYy8t8NdMHH8Vc1XdXNd-jX88CeBxCGP_bmghZDZMuTusba75SKtob0Ia-Xf_iCFv6y0apCldEfIiRMkMy7nW9sVO0ZnLLuQvkvOhBgKj5X7y7mBCQHbSUAUWg1hRHLq3_mwNOboSMAYbQinKGcl0KtIUe4x7G6nENGFOf11w_Zlws7yTASqfv8slVM",
    badge: "Bestseller",
    badgeVariant: "yellow",
    subtitle: "Multipack bundle (6 individual packs)",
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    popularity: 97,
  },
  {
    id: "lm-pancit-orig-80g",
    name: "Lucky Me! Pancit Canton Original",
    brand: "Lucky Me!",
    packSize: "80g",
    category: "noodles-soups",
    categoryLabel: "Noodles & Instant Soups",
    price: 2.75,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBMRMi84Om5p3jqypyl6MtEftVqQwdvHU3E_Eeu14UuZRJmdelg2UT4byeftBHu8hQ0BiYV--HqyL52ypmuj7wmYkNKJJLBvXpk8ZBiILar4m6bX7C-t6ahjPbCOpxdLeDMaW_DYIfvHpDOFCOOuwEAssnb0I-ZRoppuWYY86WBOXLjs9t_85C7qGNbBeFqMP2Wc16F3gmgpIrY9Z381aB_unXl-5qh5hyJpiTMzJM",
    badge: "Bestseller",
    badgeVariant: "yellow",
    subtitle: "Classic stir-fried savory noodles",
    inStock: true,
    isBestseller: true,
    popularity: 93,
  },
  {
    id: "lm-pancit-kalamansi-80g",
    name: "Lucky Me! Pancit Canton Kalamansi",
    brand: "Lucky Me!",
    packSize: "80g",
    category: "noodles-soups",
    categoryLabel: "Noodles & Instant Soups",
    price: 2.75,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtZekDK1oFpcOayGyp_WV1ZCN10x_MspY-4yQtpnwIiwEZFrB23KH1n8oryRYpy6KVnkQ57sQXRmuwFDINfdavnmJntflaxqdiSgHw0-MhZknD1NuJ9KqKnX3VHPcCKFQqU5yuoBJP39uOBaQ_CTUzyKuFS0KRLTjcmmwaTCyL6qFPLIeSw3yRNphXwxtBtL-tTTbLxwvJJ4nCbEsE2heLd7rs96hANAQZJiIgmas",
    badge: "Top Choice",
    badgeVariant: "red",
    subtitle: "Zesty calamansi flavor single pack",
    inStock: true,
    popularity: 91,
  },
  {
    id: "lm-batchoy-55g",
    name: "Lucky Me! La Paz Batchoy Instant Noodles",
    brand: "Lucky Me!",
    packSize: "55g",
    category: "noodles-soups",
    categoryLabel: "Noodles & Instant Soups",
    price: 2.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5HA5X_66sfaGEjbn5qOPZZq3vHHY9GHvD4DlcFuTa8oePd6GODtiwD5aSCBsk1iqUryMjXrG6kVLyi1fx3DmKdcqGux68lzhqg9qe8ghgYLNNq3uAqYS5_Z0r153vBBkIwV4V8RLrZTajXaaJR9oixBMpnJkMbsFDiS7CRIrEwZxnKD2b3PxWRgqcH20PdGbHAJnrZRAqA48dQw24RMyi7hgiKGNNr0o0kX6OrGg",
    subtitle: "Savory garlic & beef broth noodle soup",
    inStock: true,
    popularity: 82,
  },
  {
    id: "arg-corned-beef-260g",
    name: "Argentina Corned Beef Regular",
    brand: "Argentina",
    packSize: "260g",
    category: "canned-goods",
    categoryLabel: "Canned & Preserved",
    price: 11.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA1gCEl_ExBSEcXvUZ8kohCUoD1gxJlEViZ8VpxNBQ3QxiFx3i8uBoAkiXGKhzA3GpMapaE4F3lOLEgrHR9U6tP238R-PMnZOQm4b5P_rmLQ3YDNmFyCqE7qguTkAsq4i3Yttr1dBrcMaxVq10ejAE2OLiMELEFdZvmF5gRf-YqXNXF4iTY5C7wtQomGN24dJloGR5h6rSx5z3sZEUh9qYKNNC3MwEWZwAWinjxobs",
    badge: "Kabayan Choice",
    badgeVariant: "red",
    subtitle: "Halal certified • Classic sauté blend",
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    popularity: 96,
  },
  {
    id: "ct-flakes-oil-180g",
    name: "Century Tuna Flakes in Oil",
    brand: "Century Tuna",
    packSize: "180g",
    category: "canned-goods",
    categoryLabel: "Canned & Preserved",
    price: 7.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDfk0F0pGkeIN-nORW0NfTzphT-LjdfqSUbSWyStLz-suLXjuKvUe3e1JqvgJgULpq_6ZrE_APaC11EGrVWjBqI_lBubP556F-ohgpd8Wvtk8yQVQDvFP6HKWa-RlBYvMeLaIdWNSzIfyOXJdVeEX_ZptJ1Urv3d9DMxLTLELWohq6cof4nqhQCs_Md3VtnDg9pBEGxjVimYkXGYFrRLVR9fl_1x3yTHko0C_r64mA",
    subtitle: "Rich in Omega-3 • Easy-open can",
    inStock: true,
    isBestseller: true,
    popularity: 89,
  },
  {
    id: "dm-tomato-sauce-250g",
    name: "Del Monte Filipino Style Tomato Sauce",
    brand: "Del Monte",
    packSize: "250g",
    category: "canned-goods",
    categoryLabel: "Canned & Preserved",
    price: 5.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCH_Bv2m0NV7W9JHCbMOIcZKcx4Ho4e6f7Lles9LCpGLiSFsA_8y5bPRjEi3qq94tvG4NlF9_PueP_rOGJFd-GwUy9F_q3RduUc3RKnLXeW-IHYf2Gkc3HaXwMjbEalYiA1YCEuN7wozsF9At1qKapGYr8CjixLMgxllcYmZIPZAIP38LNxjlJMQ7RWvdejbTDY7Q97IU30UBeA7SSFH8YuZTzTTFcxW_H0iHeXMag",
    subtitle: "Sweet & rich blend for Afritada & Mechado",
    inStock: true,
    popularity: 84,
  },
  {
    id: "pf-hotdog-1kg",
    name: "Purefoods Tender Juicy Hotdog Classic",
    brand: "Purefoods",
    packSize: "1 kg",
    category: "frozen-meats",
    categoryLabel: "Frozen & Meat Delights",
    price: 32.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDn-T5wjtEVRru3DWl1xIEG5A0nWwP8hDQEKxcVXN_f4FZkA1FuVL5maFOlIfYCDkl_S7XgUUcFc7X3yW78MDT7h43iAUAdJ9uFHlmr3-5hRjyPLk-IF888ddT4C7sUjsQzoZzpm8sN6qEG10QkaXahvPnAJInqW0eMOyKmDBlIvHFIF4Sl_06WS_Bg0H2ROKgVPW9If5d6XKbw-ZVzkgxLWoDJqKoKkZxBFCiDIDo",
    badge: "Frozen",
    badgeVariant: "frozen",
    subtitle: "Chilled van delivery • Halal Chicken & Beef",
    inStock: true,
    isBestseller: true,
    popularity: 95,
  },
  {
    id: "pf-tocino-500g",
    name: "Purefoods Sweet Marinated Tocino",
    brand: "Purefoods",
    packSize: "500g",
    category: "frozen-meats",
    categoryLabel: "Frozen & Meat Delights",
    price: 24.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASFcT3YrOq1CK4M1uOo3ssYYrWcHfeGmPQiyKfacFPf43WRIceem7iBC25AQGFTqu-QkHHkzbCZg64md0o2UeRE4qyHRmsjMmlEqPKvaJeD46WaOUtcck7AgzAB1X9kHZLvblKzB5qDC-sJ6LSR8Qfv2o6fFM8ozh393oTOjdrl-Zx9bxBfBTx6E5PfzS_t66GFtxUYMAQR6RhToaf6bxlo0n-3Qspwu7-_gHuio8",
    badge: "Frozen",
    badgeVariant: "frozen",
    subtitle: "Ready-to-fry breakfast favorite",
    inStock: true,
    popularity: 86,
  },
  {
    id: "oishi-prawn-90g",
    name: "Oishi Prawn Crackers Spicy",
    brand: "Oishi",
    packSize: "90g",
    category: "snacks-sweets",
    categoryLabel: "Snacks & Sweets",
    price: 4.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB8q-dFkIWGCzoNs2D9rthUs4jlaPN5CrUmpHasTzQB6OAGEgM4CcEmiE31O5aj_tXHr9PoPdg9kdQCqwqhZiHo-z52Na5mxhSwq0zwGBn_1wFKluT9spWo4_moj3DbqCMOiq8ulcjr4Xm1PcRy1TRX0OlsLfkjL9yhpctVJqQyRlAzUncfVYyKBBhW5_EuGNLWiM_Pc_aqiOryOn340XgOVeVBCpPgwfB4MCV2QMw",
    subtitle: "Crispy spicy shrimp crackers for merienda",
    inStock: true,
    popularity: 81,
  },
  {
    id: "goldilocks-polvoron-300g",
    name: "Goldilocks Classic Polvoron Box",
    brand: "Goldilocks",
    packSize: "300g",
    category: "snacks-sweets",
    categoryLabel: "Snacks & Sweets",
    price: 22.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDmCgbfL9TuRfCaZtHkE09rut77AwKl6QrMZ8AlVJYmpl5ycVfHEjLT04vLFKPhGr6RL_zQxzQii2bWRfwtMzHS6Y2JWWMweMRcp8HAVPajTbm6uB91PpjvmrAahSr7PzxwK0tFTDErli1RpB_jQqcTikirkdhLoD6ybJ8K8ssoVR7rK5DnB7DLx4Y27OdjEML9-Ddrhre-2T_oq0m44J1Q0xqJl7KbcBN31nGax_U",
    badge: "New Arrival",
    badgeVariant: "green",
    subtitle: "Assorted milk candy shortbread bites",
    inStock: true,
    isNew: true,
    popularity: 87,
  },
  {
    id: "cebu-dried-mango-200g",
    name: "Cebu Sweet Dried Mangoes",
    brand: "7D / Guadalupe",
    packSize: "200g",
    category: "snacks-sweets",
    categoryLabel: "Snacks & Sweets",
    price: 16.0,
    originalPrice: 19.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEZA_pF7jhWmVsfn97i0jMqAHHzzpVHO2MoT3_-RoMsueaL7mGWv3hYZjpq7dWK-ir2ACoF4lG80hlFtQWMinLluqNc_hpEk9sQLlplpWCiCtGj3xopysxj14U3DL07EISd1TfFEaJK7fp9AOaIQWm47FWVsRDdL5N3-uRi-VlyEkT8kxKMPtghxWXUW7JbHaAguNxOVjA7Sk4PdkPt3u-UKLR5_h_rW-leaiMInc",
    badge: "Promo",
    badgeVariant: "yellow",
    subtitle: "Naturally sweet sun-dried Philippine mangoes",
    inStock: true,
    isPromo: true,
    popularity: 83,
  },
  {
    id: "fresh-calamansi-500g",
    name: "Fresh Philippine Calamansi Pack",
    brand: "Fresh Harvest",
    packSize: "500g",
    category: "fresh-produce",
    categoryLabel: "Fresh Asian Veg & Spices",
    price: 12.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWjWlyJRUMNQ7G8quiG5mjcWmhIyHM40lmNtfb5nu6UOfUDsS4Wr6QjrHbumnFRR4TTlkOBnc7I-CZYujcBf_QcMH867WonZQT4euK3bVkr524cJOsmQ3bXCL1yHT76DjU-78QUCkQYyf4xu_elAqyIOohaREr_ZECc5Y8N-LNUdt0SHwND4Oc6UWKN5TEgVfXdx31DQUlRnxilCLilM3WwpXMPGy1LIuyhksYh00",
    badge: "Fresh Arrival",
    badgeVariant: "green",
    subtitle: "Aromatic green calamansi limes • Daily batch",
    inStock: true,
    isNew: true,
    popularity: 89,
  },
  {
    id: "fresh-kangkong-bunch",
    name: "Fresh Kangkong (Water Spinach) & Sitaw Bundle",
    brand: "Fresh Harvest",
    packSize: "2 Bunches",
    category: "fresh-produce",
    categoryLabel: "Fresh Asian Veg & Spices",
    price: 9.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWjWlyJRUMNQ7G8quiG5mjcWmhIyHM40lmNtfb5nu6UOfUDsS4Wr6QjrHbumnFRR4TTlkOBnc7I-CZYujcBf_QcMH867WonZQT4euK3bVkr524cJOsmQ3bXCL1yHT76DjU-78QUCkQYyf4xu_elAqyIOohaREr_ZECc5Y8N-LNUdt0SHwND4Oc6UWKN5TEgVfXdx31DQUlRnxilCLilM3WwpXMPGy1LIuyhksYh00",
    subtitle: "Crisp greens for Sinigang & Adobong Kangkong",
    inStock: true,
    popularity: 79,
  },
  {
    id: "silka-papaya-200ml",
    name: "Silka Papaya Whitening Lotion",
    brand: "Silka",
    packSize: "200ml",
    category: "cosmetics-care",
    categoryLabel: "Cosmetics & Personal Care",
    price: 14.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqsE6aZ2N3S4ACn20ZrivQbdvvF7MzpgWm20s4jnzgwMoqr_XxVwijzFeqRQQVJ7fojyagabcBiTYYj91O7R3LVaO29-X7OggWl5B870m4TFksts6tIFJ2Zx710YIAl5kNHwV-eNF5KTSN_MRqY1Mkk-qTDUyuFhCUKu0_40AdGVROlJwPZgODFtBgV7N7e6xtjgQ-dFxtlWUA4UyFTX6TTGn4oo11pY79GUDGmzE",
    badge: "Kabayan Choice",
    badgeVariant: "red",
    subtitle: "Papaya enzyme & Vitamin E skin care",
    inStock: true,
    isNew: true,
    popularity: 84,
  },
  {
    id: "kojie-san-135g",
    name: "Kojie San Skin Lightening Soap",
    brand: "Kojie San",
    packSize: "135g",
    category: "cosmetics-care",
    categoryLabel: "Cosmetics & Personal Care",
    price: 9.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqsE6aZ2N3S4ACn20ZrivQbdvvF7MzpgWm20s4jnzgwMoqr_XxVwijzFeqRQQVJ7fojyagabcBiTYYj91O7R3LVaO29-X7OggWl5B870m4TFksts6tIFJ2Zx710YIAl5kNHwV-eNF5KTSN_MRqY1Mkk-qTDUyuFhCUKu0_40AdGVROlJwPZgODFtBgV7N7e6xtjgQ-dFxtlWUA4UyFTX6TTGn4oo11pY79GUDGmzE",
    badge: "Top Choice",
    badgeVariant: "yellow",
    subtitle: "Original Kojic Acid formula",
    inStock: true,
    isBestseller: true,
    popularity: 86,
  },
];

export const TOP_BRANDS = [
  "Lucky Me!",
  "Datu Puti",
  "Mama Sita's",
  "Argentina",
  "Purefoods",
  "Silver Swan",
  "Century Tuna",
  "Golden Swan",
  "Del Monte",
  "Silka",
  "Kojie San",
] as const;
