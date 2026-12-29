"use client";

import { useEffect, useState } from "react";
import styles from "./BackToTop.module.css";

/* Inline ArrowUp icon — no external dependency */
function ArrowUpIcon({
  size = 16,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        setVisible(scrollTop > 400);

        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        setProgress(Math.min(100, Math.max(0, pct)));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* Ring math */
  const radius = 21;
  const circumference = 2 * Math.PI * radius; // ~131.95
  const dashOffset = circumference - (circumference * progress) / 100;

  return (
    <button
      type="button"
      className={`${styles.btn} ${visible ? styles.visible : ""}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
    >
      {/* Circular progress ring */}
      <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="bttGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-primary-light)" />
            <stop offset="50%" stopColor="var(--accent-primary)" />
            <stop offset="100%" stopColor="var(--accent-primary-dark)" />
          </linearGradient>
        </defs>
        <circle className={styles.ringTrack} cx="24" cy="24" r={radius} />
        <circle
          className={styles.ringBar}
          cx="24"
          cy="24"
          r={radius}
          stroke="url(#bttGrad)"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: dashOffset,
          }}
        />
      </svg>

      <ArrowUpIcon size={16} className={styles.icon} />

      {/* Liquid shine overlay */}
      <span className={styles.shine} aria-hidden="true" />
    </button>
  );
}