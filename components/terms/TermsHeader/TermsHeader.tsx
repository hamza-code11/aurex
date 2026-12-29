import { TERMS_PAGE } from "@/config/terms";
import styles from "./TermsHeader.module.css";

export default function TermsHeader() {
  const { eyebrow, title, lede } = TERMS_PAGE.header;
  const { label, value } = TERMS_PAGE.meta_info;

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
