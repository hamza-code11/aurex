import type { Metadata } from "next";
import { BOOKING_CONTENT } from "@/config/booking";
import { BRAND } from "@/config/brand";
import styles from "./page.module.css";

import BookingHeader from "@/components/booking/BookingHeader/BookingHeader";
import BookingInfo from "@/components/booking/BookingInfo/BookingInfo";
import BookingForm from "@/components/booking/BookingForm/BookingForm";

const { title, description } = BOOKING_CONTENT.meta;
const shareTitle = `${title} | ${BRAND.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/booking" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    url: "/booking",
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

type BookingPageProps = {
  searchParams: Promise<{ service?: string }>;
};

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const { service } = await searchParams;
  const initialService = service ?? "";

  return (
    <div className={styles.page}>
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        <BookingHeader />

        <div className={styles.split}>
          <BookingInfo />
          <BookingForm initialService={initialService} />
        </div>
      </div>
    </div>
  );
}