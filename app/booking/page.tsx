import type { Metadata } from "next";
import { BOOKING_CONTENT } from "@/config/booking";
import styles from "./page.module.css";

import BookingHeader from "@/components/booking/BookingHeader/BookingHeader";
import BookingInfo from "@/components/booking/BookingInfo/BookingInfo";
import BookingForm from "@/components/booking/BookingForm/BookingForm";

export const metadata: Metadata = {
  title: BOOKING_CONTENT.meta.title,
  description: BOOKING_CONTENT.meta.description,
};

export default function BookingPage() {
  return (
    <main className={styles.page}>
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        {/* Full-width header */}
        <BookingHeader />

        {/* Split: info left / form right */}
        <div className={styles.split}>
          <BookingInfo />
          <BookingForm />
        </div>
      </div>
    </main>
  );
}