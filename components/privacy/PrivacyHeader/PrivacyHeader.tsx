import { PRIVACY_PAGE } from "@/config/privacy";
import styles from "./PrivacyHeader.module.css";

export default function PrivacyHeader() {
  const { eyebrow, title, lede } = PRIVACY_PAGE.header;
  const { label, value } = PRIVACY_PAGE.meta_info;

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

        <div className={styles.updated}>
          <span className={styles.updatedDot} aria-hidden="true" />
          <span className={styles.updatedLabel}>{label}</span>
          <span className={styles.updatedValue}>{value}</span>
        </div>
      </div>
    </header>
  );
}
