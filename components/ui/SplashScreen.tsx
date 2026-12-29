"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND } from "@/config/brand";
import styles from "./SplashScreen.module.css";

const SHOW_MS = 3200;
const EXIT_MS = 850;
const SERVICES = ["Paint Protection Film", "Ceramic Coating", "Detailing"];

export default function SplashScreen() {
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  // Runs on every full page load (F5). Nothing is stored.
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const showFor = reduced ? 600 : SHOW_MS;
    const exitFor = reduced ? 200 : EXIT_MS;

    document.body.style.overflow = "hidden";
    const leaveTimer = window.setTimeout(() => setLeaving(true), showFor);
    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = "";
      setDone(true);
    }, showFor + exitFor);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`${styles.splash} ${leaving ? styles.leaving : ""}`}
      role="status"
      aria-label={`${BRAND.name} loading`}
    >
      <div className={styles.stage}>
        <div className={styles.brand}>
          <div className={styles.film}>
            <Image
              src={BRAND.logo.dark}
              alt={BRAND.logo.alt}
              width={240}
              height={80}
              priority
              className={styles.logo}
            />
          </div>
          <span className={styles.edge} aria-hidden="true" />
        </div>

        {/* Car roofline: the surface being protected */}
        <svg
          className={styles.car}
          viewBox="0 0 600 110"
          fill="none"
          aria-hidden="true"
        >
          <path
            pathLength={1}
            d="M10 92 C60 88 70 70 140 62 C200 55 245 18 335 16 C420 14 455 52 505 62 C560 70 585 74 590 92"
          />
        </svg>

        <ul className={styles.services}>
          {SERVICES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <div className={styles.progress} aria-hidden="true" />
    </div>
  );
}
