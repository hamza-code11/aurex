import { GALLERY_PAGE } from "@/config/gallery";
import styles from "./GalleryHeader.module.css";

export default function GalleryHeader() {
  const { eyebrow, title, lede } = GALLERY_PAGE.header;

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
