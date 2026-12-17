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
  icons: {"icon":"/diagemlab.ico"},

  title: "diagemlab",
  description:
    "Diagemlab is a premium curated marketplace for modern, conscious luxury jewelry made from sustainable, lab-grown diamonds, gemstones, and recycled metals.",
  keywords: ["lab-grown diamonds", "jewelry marketplace", "sustainable luxury", "rings", "earrings", "necklaces", "conscious fashion"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
        <div data-domain-logo={true} style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="diagemlab.net home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/diagemlab.ico" alt="" width="32" height="32" style={{objectFit:"contain"}} />diagemlab.net</a></div>
        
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
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@diagemlab.net</span>
      </aside>
      </body>
    </html>
  );
}
