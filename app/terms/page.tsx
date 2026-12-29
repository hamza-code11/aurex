import type { Metadata } from "next";
import { TERMS_PAGE } from "@/config/terms";
import styles from "./page.module.css";

import TermsHeader from "@/components/terms/TermsHeader/TermsHeader";
import TermsContent from "@/components/terms/TermsContent/TermsContent";

export const metadata: Metadata = {
  title: TERMS_PAGE.meta.title,
  description: TERMS_PAGE.meta.description,
};

export default function TermsPage() {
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
        <TermsHeader />
        <TermsContent />
      </div>
    </main>
  );
}
