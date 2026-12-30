import type { Metadata } from "next";
import { CONTACT_PAGE } from "@/config/contact";
import { BRAND } from "@/config/brand";
import styles from "./page.module.css";

import ContactHeader from "@/components/contact/ContactHeader/ContactHeader";
import ContactInfo from "@/components/contact/ContactInfo/ContactInfo";
import ContactForm from "@/components/contact/ContactForm/ContactForm";
import ContactFaq from "@/components/contact/ContactFaq/ContactFaq";

const { title, description } = CONTACT_PAGE.meta;
const shareTitle = `${title} | ${BRAND.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    url: "/contact",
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

export default function ContactPage() {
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
        <ContactHeader />

        <div className={styles.split}>
          <ContactInfo />
          <ContactForm />
        </div>

        <ContactFaq />
      </div>
    </div>
  );
}
