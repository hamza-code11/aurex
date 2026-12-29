"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./StudioReel.module.css";

/* ---------- Reveal wrapper ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add(styles.revealed);
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`${styles.reveal} ${className}`}>
      {children}
    </div>
  );
}

/* ---------- Video Card ---------- */
function VideoCard({
  src,
  poster,
  num,
  tag,
  caption,
  height = "tall",
}: {
  src: string;
  poster?: string;
  num: string;
  tag: string;
  caption: string;
  height?: "tall" | "short" | "medium";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /* Auto play/pause based on viewport */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay blocked — show first frame
          });
          setIsPlaying(true);
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`${styles.videoCard} ${styles[height]}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        className={styles.video}
      />

      {/* Scrim */}
      <div className={styles.videoScrim} aria-hidden="true" />

      {/* Top meta */}
      <div className={styles.videoTop}>
        <span className={styles.videoNum}>{num}</span>
        <span className={styles.videoTag}>{tag}</span>
      </div>

      {/* Play indicator (visible when paused) */}
      {!isPlaying && (
        <div className={styles.playIndicator} aria-hidden="true">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <polygon points="6,4 20,12 6,20" />
          </svg>
        </div>
      )}

      {/* Bottom caption */}
      <div className={styles.videoCaption}>
        <span className={styles.captionDot} aria-hidden="true" />
        <span>{caption}</span>
      </div>
    </div>
  );
}

/* ---------- Reel data ---------- */
const REEL = [
  {
    src: "/reel/01.mp4",
    poster: "/reel/01.png",
    num: "01",
    tag: "PPF Install",
    caption: "Full front wrap — Porsche 911",
    height: "tall" as const,
  },
  {
    src: "/reel/02.mp4",
    poster: "/reel/02.png",
    num: "02",
    tag: "Ceramic",
    caption: "Ceramic coating — deep gloss finish",
    height: "short" as const,
  },
  {
    src: "/reel/03.mp4",
    poster: "/reel/03.png",
    num: "03",
    tag: "Correction",
    caption: "Multi-stage paint correction",
    height: "medium" as const,
  },
  {
    src: "/reel/04.mp4",
    poster: "/reel/04.png",
    num: "04",
    tag: "Detail",
    caption: "Interior detailing — hand-finished",
    height: "tall" as const,
  },
];

/* ---------- Main ---------- */
export default function StudioReel() {
  return (
    <section
      className={styles.section}
      aria-labelledby="studio-reel-title"
      id="studio-reel"
    >
      {/* ===== Ambient bg ===== */}
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        {/* ===== Header ===== */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <Reveal>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowNum}>02.2</span>
                <span className={styles.eyebrowLine} />
                <span>Behind the film</span>
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h2 id="studio-reel-title" className={styles.title}>
                The work, <span className={styles.titleAccent}>in motion.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className={styles.headerRight}>
              <p className={styles.lede}>
                A look inside the studio — film application, ceramic
                layering, correction passes, hand-finished detail. Every
                clip shot in our bay, no filters.
              </p>
              <Link href="/gallery" className={styles.headerLink}>
                <span>Full gallery</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* ===== Reel grid ===== */}
        <div className={styles.gridWrap}>
          {REEL.map((v, i) => (
            <Reveal key={v.num} delay={i * 100}>
              <VideoCard {...v} />
            </Reveal>
          ))}
        </div>

        {/* ===== Footer note ===== */}
        <Reveal delay={150}>
          <div className={styles.footer}>
            <span className={styles.footerDot} aria-hidden="true" />
            <span>
              All footage shot on-site · Autoplay is muted for your convenience
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
