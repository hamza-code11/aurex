import type { Metadata } from "next";
import { TERMS_PAGE } from "@/config/terms";
import { BRAND } from "@/config/brand";
import styles from "./page.module.css";

import TermsHeader from "@/components/terms/TermsHeader/TermsHeader";
import TermsContent from "@/components/terms/TermsContent/TermsContent";

const { title, description } = TERMS_PAGE.meta;
const shareTitle = `${title} | ${BRAND.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    url: "/terms",
    title: shareTitle,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: BRAND.name,
      },
    ],
  },
};

export default function TermsPage() {
  return (
    <div className={styles.page}>
      {/* Ambient background */}
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        <TermsHeader />
        <TermsContent />
      </div>
    </div>
  );
}