"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROCESS_CONTENT } from "@/config/process";
import styles from "./Process.module.css";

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
      { threshold: 0.15, rootMargin: "0px 0px -80px 0px" }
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

/* ---------- Icon map ---------- */
function StepIcon({ name }: { name: string }) {
  switch (name) {
    case "chat":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "pen":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
        </svg>
      );
    case "shield":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "check":
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
  }
}

/* ---------- Main ---------- */
export default function Process() {
  const {
    eyebrow,
    title,
    lede,
    image,
    steps,
    stats,
    actions,
  } = PROCESS_CONTENT;

  return (
    <section
      className={styles.section}
      aria-labelledby="process-title"
      id="our-process"
    >
      {/* ===== Ambient bg ===== */}
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        {/* ===== Section header ===== */}
        <Reveal>
          <div className={styles.header}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              <span>{eyebrow}</span>
            </span>
            <h2 id="process-title" className={styles.title}>
              {title.prefix}{" "}
              <span className={styles.titleAccent}>{title.accent}</span>{" "}
              {title.suffix}
            </h2>
          </div>
        </Reveal>

        {/* ===== Split: image left / content right ===== */}
        <div className={styles.split}>
          {/* ---- LEFT: image with hotspots (stretches to content height) ---- */}
          <Reveal className={styles.visualWrap}>
            <div className={styles.visual}>
              <div className={styles.visualFrame}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={styles.visualImage}
                />
                <div className={styles.visualScrim} />

                {/* Numbered hotspots */}
                {steps.map((h) => (
                  <div
                    key={h.id}
                    className={styles.hotspot}
                    style={{ top: h.hotspot.top, left: h.hotspot.left }}
                  >
                    <span className={styles.hotspotPin}>
                      <span className={styles.hotspotPulse} />
                      {h.id}
                    </span>
                    <span className={styles.hotspotLabel}>
                      {h.hotspot.label}
                    </span>
                  </div>
                ))}

                {/* Caption at bottom */}
                <div className={styles.visualCaption}>
                  <span className={styles.captionDot} />
                  <span>{image.caption}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ---- RIGHT: steps + stats + CTA ---- */}
          <div className={styles.content}>
            <Reveal delay={100}>
              <p className={styles.lede}>{lede}</p>
            </Reveal>

            {/* Step rows */}
            <ul className={styles.features}>
              {steps.map((s, i) => (
                <Reveal key={s.id} delay={i * 80}>
                  <li className={styles.feature}>
                    <span className={styles.featureIcon}>
                      <StepIcon name={s.icon} />
                    </span>
                    <div className={styles.featureBody}>
                      <h3 className={styles.featureTitle}>{s.title}</h3>
                      <p className={styles.featureDetail}>{s.detail}</p>
                    </div>
                    <span className={styles.stepNum}>
                      {String(s.id).padStart(2, "0")}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>

            {/* Stats */}
            <Reveal delay={200}>
              <dl className={styles.specs}>
                {stats.map((s) => (
                  <div key={s.label} className={styles.spec}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* CTA */}
            <Reveal delay={300}>
              <div className={styles.actions}>
                <Link href={actions.primary.href} className={styles.primary}>
                  <span>{actions.primary.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
                <Link href={actions.secondary.href} className={styles.secondaryLink}>
                  {actions.secondary.label}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}