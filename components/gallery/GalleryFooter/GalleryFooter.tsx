import Link from "next/link";
import { GALLERY_PAGE } from "@/config/gallery";
import styles from "./GalleryFooter.module.css";

export default function GalleryFooter() {
  const { eyebrow, title, lede, primary, secondary } = GALLERY_PAGE.footer;

  return (
    <section className={styles.footer}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>

        <h2 className={styles.title}>
          <span className={styles.titleAccent}>{title}</span>
        </h2>

        <p className={styles.lede}>{lede}</p>
      </div>

      <div className={styles.actions}>
        <Link href={primary.href} className={styles.primary}>
          <span>{primary.label}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>

        <Link href={secondary.href} className={styles.secondary}>
          {secondary.label}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
