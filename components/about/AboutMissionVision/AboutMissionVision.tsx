import { ABOUT_PAGE } from "@/config/about";
import styles from "./AboutMissionVision.module.css";

export default function AboutMissionVision() {
  const { eyebrow, title, mission, vision } = ABOUT_PAGE.missionVision;

  return (
    <section className={styles.section} aria-labelledby="mv-title">
      {/* Header */}
      <header className={styles.header}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>
        <h2 id="mv-title" className={styles.title}>
          {title}
        </h2>
      </header>

      {/* Two panels */}
      <div className={styles.panels}>
        {/* Mission */}
        <article className={styles.panel}>
          <span className={styles.panelLabel}>{mission.label}</span>
          <span className={styles.panelMark} aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className={styles.panelText}>
            {mission.text}
          </blockquote>
          <p className={styles.panelNote}>{mission.note}</p>
        </article>

        {/* Vision */}
        <article className={`${styles.panel} ${styles.panelAlt}`}>
          <span className={styles.panelLabel}>{vision.label}</span>
          <span className={styles.panelMark} aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className={styles.panelText}>
            {vision.text}
          </blockquote>
          <p className={styles.panelNote}>{vision.note}</p>
        </article>
      </div>
    </section>
  );
}
