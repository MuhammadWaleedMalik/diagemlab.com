import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { UserProvider } from "@/context/UserContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Diagemlab | Future-Forward Lab-Grown Diamonds & Jewelry",
  description:
    "Diagemlab is a premium curated marketplace for modern, conscious luxury jewelry made from sustainable, lab-grown diamonds, gemstones, and recycled metals.",
  keywords: ["lab-grown diamonds", "jewelry marketplace", "sustainable luxury", "rings", "earrings", "necklaces", "conscious fashion"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
        <UserProvider>
          <WishlistProvider>
            <CartProvider>
              <Toaster position="top-right" toastOptions={{ duration: 4000, style: { background: "#171717", color: "#fff", borderRadius: "0px", fontFamily: "var(--font-sans)" } }} />
              <Header />
              <CartDrawer />
              <main className="flex-1 flex flex-col">{children}</main>
              <Footer />
            </CartProvider>
          </WishlistProvider>
        </UserProvider>
      </body>
    </html>
  );
}
