import type { Metadata } from "next";
import { PRIVACY_PAGE } from "@/config/privacy";
import { BRAND } from "@/config/brand";
import styles from "./page.module.css";

import PrivacyHeader from "@/components/privacy/PrivacyHeader/PrivacyHeader";
import PrivacyContent from "@/components/privacy/PrivacyContent/PrivacyContent";

const { title, description } = PRIVACY_PAGE.meta;
const shareTitle = `${title} | ${BRAND.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    url: "/privacy",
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

export default function PrivacyPage() {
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
        <PrivacyHeader />
        <PrivacyContent />
      </div>
    </div>
  );
}