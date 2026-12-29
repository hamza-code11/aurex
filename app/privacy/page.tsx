import type { Metadata } from "next";
import { PRIVACY_PAGE } from "@/config/privacy";
import styles from "./page.module.css";

import PrivacyHeader from "@/components/privacy/PrivacyHeader/PrivacyHeader";
import PrivacyContent from "@/components/privacy/PrivacyContent/PrivacyContent";

export const metadata: Metadata = {
  title: PRIVACY_PAGE.meta.title,
  description: PRIVACY_PAGE.meta.description,
};

export default function PrivacyPage() {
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
        <PrivacyHeader />
        <PrivacyContent />
      </div>
    </main>
  );
}
