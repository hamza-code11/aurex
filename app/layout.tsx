import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/navbar/Navbar";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/ui/BackToTop";
import SplashScreen from "@/components/ui/SplashScreen";
import { BRAND } from "@/config/brand";

/* ============================================================
   FONT — Inter (3 weights only: 400, 700, 800)
   Files at: src/app/fonts/
   ============================================================ */
const inter = localFont({
  src: [
    { path: "./fonts/Inter-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Inter-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Inter-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-noorani",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

const SITE_URL = BRAND.url || "https://aurex.studio";
const DESCRIPTION =
  "Premium Paint Protection Film, ceramic coating and precision automotive detailing — engineered to preserve your vehicle's finish.";

/* ---------- Metadata ---------- */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AUREX Automotive Studio | Premium PPF & Detailing",
    template: "%s | AUREX Automotive Studio",
  },
  description: DESCRIPTION,
  keywords: [
    "PPF",
    "Paint Protection Film",
    "Ceramic Coating",
    "Paint Correction",
    "Automotive Detailing",
    "Car Detailing",
    "AUREX",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AUREX Automotive Studio",
    title: "AUREX Automotive Studio | Premium PPF & Detailing",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /* ---------- JSON-LD: WebSite ---------- */
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND.name,
    description: DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#business` },
  };

  /* ---------- JSON-LD: AutoDetailing ---------- */
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoDetailing",
    "@id": `${SITE_URL}/#business`,
    name: BRAND.name,
    image: `${SITE_URL}${BRAND.logo.dark}`,
    url: SITE_URL,
    telephone: BRAND.phone || undefined,
    email: BRAND.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.shop || "Studio Address",
      addressCountry: "AE",
    },
    openingHoursSpecification: BRAND.workingHours.days
      .filter((d) => !d.closed && d.open && d.close)
      .map((d) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: d.day,
        opens: d.open,
        closes: d.close,
      })),
    sameAs: [
      BRAND.social.facebook,
      BRAND.social.instagram,
      BRAND.social.youtube,
      BRAND.social.whatsapp,
    ].filter(Boolean),
    priceRange: "$$$",
    makesOffer: [
      "Paint Protection Film (PPF)",
      "Ceramic Coating",
      "Paint Correction",
      "Interior Detailing",
      "Window Tinting",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };

  return (
    <html
      lang="en"
      className={inter.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Theme bootstrap */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body>
        <SplashScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
