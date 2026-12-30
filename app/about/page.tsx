import type { Metadata } from "next";
import { ABOUT_PAGE } from "@/config/about";
import { BRAND } from "@/config/brand";
import styles from "./page.module.css";

import AboutHeader from "@/components/about/AboutHeader/AboutHeader";
import AboutStory from "@/components/about/AboutStory/AboutStory";
import AboutStats from "@/components/about/AboutStats/AboutStats";
import AboutMissionVision from "@/components/about/AboutMissionVision/AboutMissionVision";
import AboutWhyChoose from "@/components/about/AboutWhyChoose/AboutWhyChoose";
import AboutStudio from "@/components/about/AboutStudio/AboutStudio";

const { title, description } = ABOUT_PAGE.meta;
const shareTitle = `${title} | ${BRAND.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    url: "/about",
    title: shareTitle,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: BRAND.name,
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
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
    </div>
  );
}
