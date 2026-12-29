import type { Metadata } from "next";
import { GALLERY_PAGE } from "@/config/gallery";
import styles from "./page.module.css";

import GalleryHeader from "@/components/gallery/GalleryHeader/GalleryHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid/GalleryGrid";
import GalleryFooter from "@/components/gallery/GalleryFooter/GalleryFooter";

export const metadata: Metadata = {
  title: GALLERY_PAGE.meta.title,
  description: GALLERY_PAGE.meta.description,
};

export default function GalleryPage() {
  return (
    <main className={styles.page}>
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
    </main>
  );
}
