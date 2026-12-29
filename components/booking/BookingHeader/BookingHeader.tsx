import { BOOKING_CONTENT } from "@/config/booking";
import styles from "./BookingHeader.module.css";

export default function BookingHeader() {
  const { eyebrow, title, lede } = BOOKING_CONTENT.header;

  return (
    <header className={styles.header}>
      {/* Top content — constrained width */}
      <div className={styles.top}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>

        <h1 className={styles.title}>
          {title.prefix}{" "}
          <span className={styles.titleAccent}>{title.accent}</span>
          {title.suffix}
        </h1>

        <p className={styles.lede}>{lede}</p>
      </div>
    </header>
  );
}
