import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/navbar/Navbar";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/ui/BackToTop";
import SplashScreen from "@/components/ui/SplashScreen";
import ScrollToTop from "@/components/layout/ScrollToTop";
import JsonLd from "@/components/seo/JsonLd";
import { BRAND } from "@/config/brand";
import ServiceWorkerRegistration from "@/components/pwa/ServiceWorkerRegistration";
import InstallPrompt from "@/components/pwa/InstallPrompt";

/* FONT — Inter (400, 700, 800) */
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

const SITE_URL = BRAND.url || "https://aurex-brown-three.vercel.app";
const DESCRIPTION =
  "Premium Paint Protection Film, ceramic coating and precision automotive detailing — engineered to preserve your vehicle's finish.";

/* AM/PM → 24-hour */
function to24h(time: string) {
  const m = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!m) return time;
  let h = parseInt(m[1], 10);
  const min = m[2];
  const mer = (m[3] || "").toUpperCase();
  if (mer === "PM" && h !== 12) h += 12;
  if (mer === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}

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
    url: "/",
    siteName: "AUREX Automotive Studio",
    title: "AUREX Automotive Studio | Premium PPF & Detailing",
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AUREX Automotive Studio",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "AUREX", statusBarStyle: "black" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B0B0B",
};


const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BRAND.name,
  description: DESCRIPTION,
  publisher: { "@id": `${SITE_URL}/#business` },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BRAND.name,
  url: SITE_URL,
  image: `${SITE_URL}${BRAND.logo.dark}`,
  logo: `${SITE_URL}${BRAND.logo.dark}`,
  telephone: BRAND.phone || undefined,
  email: BRAND.email || undefined,
  address: {
    "@type": "PostalAddress",
    streetAddress: BRAND.shop || undefined,
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  openingHoursSpecification: BRAND.workingHours.days
    .filter((d) => !d.closed && d.open && d.close)
    .map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: d.day,
      opens: to24h(d.open),
      closes: to24h(d.close),
    })),
  sameAs: [BRAND.social.facebook, BRAND.social.instagram].filter(Boolean),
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Theme bootstrap */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__installEvent=e;window.dispatchEvent(new Event('install-ready'));});`,
          }}
        />
        <JsonLd data={websiteSchema} />
        <JsonLd data={businessSchema} />
      </head>
      <body>
        <ServiceWorkerRegistration />
        <ScrollToTop />
        <SplashScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
        <InstallPrompt />
      </body>
    </html>
  );
}