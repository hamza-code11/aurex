import Image from "next/image";
import { ABOUT_PAGE } from "@/config/about";
import styles from "./AboutStory.module.css";

export default function AboutStory() {
  const { eyebrow, title, paragraphs, quote, quoteAuthor, image, imageCaption } =
    ABOUT_PAGE.story;

  return (
    <section className={styles.story} aria-labelledby="story-title">
      {/* Left — copy */}
      <div className={styles.copy}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>

        <h2 id="story-title" className={styles.title}>
          {title}
        </h2>

        <div className={styles.paragraphs}>
          {paragraphs.map((p, i) => (
            <p key={i} className={styles.paragraph}>
              {p}
            </p>
          ))}
        </div>

        {/* Pull quote */}
        <figure className={styles.quote}>
          <span className={styles.quoteMark} aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className={styles.quoteText}>{quote}</blockquote>
          <figcaption className={styles.quoteAuthor}>
            <span className={styles.quoteLine} aria-hidden="true" />
            {quoteAuthor}
          </figcaption>
        </figure>
      </div>

      {/* Right — image */}
      <div className={styles.visual}>
        <div className={styles.visualFrame}>
          <Image
            src={image}
            alt="AUREX studio"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className={styles.visualImage}
          />
          <div className={styles.visualScrim} />

          <div className={styles.visualCaption}>
            <span className={styles.captionDot} aria-hidden="true" />
            <span>{imageCaption}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
