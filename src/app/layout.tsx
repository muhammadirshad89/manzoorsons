import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import JsonLd from "@/components/JsonLd";
import { site } from "@/content/site";
import { organizationLd } from "@/lib/seo";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--serif" });
const sans = Manrope({ subsets: ["latin"], variable: "--sans" });

export const viewport: Viewport = { themeColor: "#141312" };
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Manzoor Sons | Event Management & Wedding Decorators in Karachi", template: "%s | Manzoor Sons" },
  description: "80 years of business legacy in wedding decoration, catering, marquees, tent manufacturing and corporate events in Karachi, Pakistan.",
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
