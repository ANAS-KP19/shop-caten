import type { Metadata } from "next";
import "./globals.css";
import { OrderListProvider } from "@/context/OrderListContext";
import { StoreDataProvider } from "@/context/StoreDataContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingOrderDock } from "@/components/FloatingOrderDock";

export const metadata: Metadata = {
  title: "PINAS SUPERMARKET | Authentic Filipino Grocery Catalog — Al Khobar & Dammam",
  description:
    "Browse authentic Filipino groceries, select items, and send your order request directly via WhatsApp (+966 55 060 2950). Delivery across Al Khobar & Dammam. Minimum order SAR 100.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-surface text-on-surface">
        <StoreDataProvider>
          <OrderListProvider>
            <Header />
            <main className="flex-1 w-full pb-24">{children}</main>
            <FloatingOrderDock />
            <Footer />
          </OrderListProvider>
        </StoreDataProvider>
      </body>
    </html>
  );
}
