import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { MobileCartBar } from "@/components/cart/MobileCartBar";
import { ItemCustomization } from "@/components/menu/ItemCustomization";
import { restaurant, siteUrl } from "@/data/restaurant";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const sans = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "New Airport Restaurant, Marol | Mughlai, Biryani & Kebabs in Mumbai", template: "%s | New Airport Restaurant, Marol" },
  description: "New Airport Restaurant near Marol Naka, Andheri East: biryani, Mughlai and North Indian curries, tandoori kebabs and Chinese favourites. Browse the menu and order on WhatsApp.",
  openGraph: { type: "website", locale: "en_IN", siteName: restaurant.name },
};
export const viewport: Viewport = { themeColor: "#f8f5ee", viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  url: siteUrl,
  image: `${siteUrl}/food/spread.webp`,
  telephone: restaurant.phone.tel,
  servesCuisine: restaurant.cuisines,
  menu: `${siteUrl}/menu`,
  address: { "@type": "PostalAddress", streetAddress: restaurant.address.street, addressLocality: restaurant.address.locality, addressRegion: restaurant.address.region, postalCode: restaurant.address.postalCode, addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 bg-forest px-4 py-3 font-bold text-cream focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        <span id="top" />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <MobileCartBar />
        <CartDrawer />
        <ItemCustomization />
        <Providers />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
