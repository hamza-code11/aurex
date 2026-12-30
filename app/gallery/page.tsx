import type { Metadata } from "next";
import { GALLERY_PAGE } from "@/config/gallery";
import { BRAND } from "@/config/brand";
import styles from "./page.module.css";

import GalleryHeader from "@/components/gallery/GalleryHeader/GalleryHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid/GalleryGrid";
import GalleryFooter from "@/components/gallery/GalleryFooter/GalleryFooter";

const { title, description } = GALLERY_PAGE.meta;
const shareTitle = `${title} | ${BRAND.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    url: "/gallery",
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

export default function GalleryPage() {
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
        <GalleryHeader />
        <GalleryGrid />
        <GalleryFooter />
      </div>
    </div>
  );
}