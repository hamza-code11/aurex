import { SERVICES_PAGE } from "@/config/services";
import styles from "./ServicesHeader.module.css";

export default function ServicesHeader() {
  const { eyebrow, title, lede } = SERVICES_PAGE.header;

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>

        <h1 className={styles.title}>
          {title.prefix}{" "}
          <span className={styles.titleAccent}>{title.accent}</span>{" "}
          {title.suffix}
        </h1>

        <p className={styles.lede}>{lede}</p>
      </div>
    </header>
  );
}
