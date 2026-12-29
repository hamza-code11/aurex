import { ABOUT_PAGE } from "@/config/about";
import styles from "./AboutHeader.module.css";

export default function AboutHeader() {
  const { eyebrow, title, lede } = ABOUT_PAGE.header;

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
