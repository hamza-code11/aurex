import type { Metadata } from "next";
import { ABOUT_PAGE } from "@/config/about";
import styles from "./page.module.css";

import AboutHeader from "@/components/about/AboutHeader/AboutHeader";
import AboutStory from "@/components/about/AboutStory/AboutStory";
import AboutStats from "@/components/about/AboutStats/AboutStats";
import AboutMissionVision from "@/components/about/AboutMissionVision/AboutMissionVision";
import AboutWhyChoose from "@/components/about/AboutWhyChoose/AboutWhyChoose";
import AboutStudio from "@/components/about/AboutStudio/AboutStudio";

export const metadata: Metadata = {
  title: ABOUT_PAGE.meta.title,
  description: ABOUT_PAGE.meta.description,
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        <AboutHeader />
        <AboutStory />
        <AboutStats />
        <AboutMissionVision />
        <AboutWhyChoose />
        <AboutStudio />
      </div>
    </main>
  );
}
