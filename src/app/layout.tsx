import type { Metadata } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { VideoCallModal } from "@/components/VideoCallModal";
import { Footer } from "@/components/Footer";
import { getLiveMetalRates } from "@/lib/catalog-service";
import { DEFAULT_METAL_RATES } from "@/lib/catalog-data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "Gunvantlal & Sons | Heritage Jewellers, Surat (Est. 1968)",
    template: "%s | Gunvantlal & Sons",
  },
  description:
    "BIS 916 HUID hallmarked 22K gold, IGI & GIA certified Surat diamonds, and royal bridal jewellery. Transparent pricing, lifetime exchange & 100% insured transit.",
};

async function LiveNavbar() {
  const rates = await getLiveMetalRates();
  return <Navbar rates={rates} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#1C1917]">
        <CartProvider>
          <Suspense fallback={<Navbar rates={DEFAULT_METAL_RATES} />}>
            <LiveNavbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <VideoCallModal />
        </CartProvider>
      </body>
    </html>
  );
}
