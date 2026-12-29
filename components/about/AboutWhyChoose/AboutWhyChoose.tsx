import Image from "next/image";
import { ABOUT_PAGE } from "@/config/about";
import styles from "./AboutWhyChoose.module.css";

export default function AboutWhyChoose() {
  const { eyebrow, title, intro, image, imageCaption, items } =
    ABOUT_PAGE.whyChoose;

  return (
    <section className={styles.section} aria-labelledby="why-title">
      {/* Header */}
      <header className={styles.header}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>
        <h2 id="why-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.intro}>{intro}</p>
      </header>

      {/* Split — image left · list right */}
      <div className={styles.split}>
        {/* Image */}
        <div className={styles.visual}>
          <div className={styles.visualFrame}>
            <Image
              src={image}
              alt="AUREX installer at work"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className={styles.visualImage}
            />
            <div className={styles.visualScrim} />

            <div className={styles.visualCaption}>
              <span className={styles.captionDot} aria-hidden="true" />
              <span>{imageCaption}</span>
            </div>
          </div>
        </div>

        {/* List */}
        <ol className={styles.list}>
          {items.map((item) => (
            <li key={item.num} className={styles.item}>
              <span className={styles.itemNum}>{item.num}</span>

              <div className={styles.itemBody}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDetail}>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
