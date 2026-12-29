import { CONTACT_PAGE } from "@/config/contact";
import styles from "./ContactHeader.module.css";

export default function ContactHeader() {
  const { eyebrow, title, lede } = CONTACT_PAGE.header;

  return (
    <header className={styles.header}>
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
