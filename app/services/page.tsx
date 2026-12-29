import type { Metadata } from "next";
import { SERVICES_PAGE } from "@/config/services";
import styles from "./page.module.css";

import ServicesHeader from "@/components/services/ServicesHeader/ServicesHeader";
import ServicesGallery from "@/components/services/ServicesGallery/ServicesGallery";

export const metadata: Metadata = {
  title: SERVICES_PAGE.meta.title,
  description: SERVICES_PAGE.meta.description,
};

export default function ServicesPage() {
  return (
    <main className={styles.page}>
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
    </main>
  );
}

