import type { Metadata } from "next";
import { CONTACT_PAGE } from "@/config/contact";
import styles from "./page.module.css";

import ContactHeader from "@/components/contact/ContactHeader/ContactHeader";
import ContactInfo from "@/components/contact/ContactInfo/ContactInfo";
import ContactForm from "@/components/contact/ContactForm/ContactForm";
import ContactFaq from "@/components/contact/ContactFaq/ContactFaq";

export const metadata: Metadata = {
  title: CONTACT_PAGE.meta.title,
  description: CONTACT_PAGE.meta.description,
};

export default function ContactPage() {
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
        <ContactHeader />

        <div className={styles.split}>
          <ContactInfo />
          <ContactForm />
        </div>

        <ContactFaq />
      </div>
    </main>
  );
}
