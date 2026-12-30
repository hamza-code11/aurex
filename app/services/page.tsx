import type { Metadata } from "next";
import { SERVICES_PAGE } from "@/config/services";
import { BRAND } from "@/config/brand";
import styles from "./page.module.css";

import ServicesHeader from "@/components/services/ServicesHeader/ServicesHeader";
import ServicesGallery from "@/components/services/ServicesGallery/ServicesGallery";

const { title, description } = SERVICES_PAGE.meta;
const shareTitle = `${title} | ${BRAND.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    url: "/services",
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

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        <ServicesHeader />
        <ServicesGallery />
      </div>
    </div>
  );
}
