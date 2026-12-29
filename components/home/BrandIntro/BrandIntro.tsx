"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./BrandIntro.module.css";

/* ---------- Animated Counter ---------- */
function Counter({
  end,
  suffix = "",
  duration = 1800,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(end * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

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
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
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

/* ---------- Features ---------- */
const FEATURES = [
  {
    num: "01",
    title: "Certified Installers",
    detail:
      "Factory-trained technicians with 10+ years of PPF experience — every panel, every corner, by hand.",
  },
  {
    num: "02",
    title: "Self-Healing Film",
    detail:
      "Military-grade polyurethane that heals light scratches with heat — keeps your paint flawless for years.",
  },
  {
    num: "03",
    title: "Warranty Backed",
    detail:
      "Up to 10 years of manufacturer-backed coverage, transferable, with full documentation on every install.",
  },
];

/* ---------- Main ---------- */
export default function BrandIntro() {
  return (
    <section className={styles.section} aria-labelledby="brand-intro-title">
      {/* ===== Ambient background ===== */}
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        {/* ===== TOP — Editorial split ===== */}
        <div className={styles.top}>
          {/* LEFT — copy */}
          <div className={styles.copy}>
            <Reveal>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowNum}>02</span>
                <span className={styles.eyebrowLine} />
                <span>Brand Story</span>
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h2 id="brand-intro-title" className={styles.title}>
                Built for cars{" "}
                <span className={styles.titleAccent}>obsessed</span> over.
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <p className={styles.lede}>
                AUREX is a boutique automotive studio built around a single
                obsession — preserving the finish of every vehicle that
                rolls through our doors. From factory-fresh supercars to
                daily drivers, we apply film, ceramic and detail with the
                precision of a watchmaker.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <p className={styles.secondary}>
                Every install is done by hand. Every panel is measured
                twice. Every finish is inspected under studio light until
                it's flawless.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className={styles.actions}>
                <Link href="/about" className={styles.primary}>
                  <span>Our story</span>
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
                <Link href="/gallery" className={styles.secondaryLink}>
                  View our work
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* ===== RIGHT — Studio Manifesto ===== */}
          <Reveal delay={200} className={styles.manifestoWrap}>
            <div className={styles.manifesto}>
              {/* Vertical gold rail */}
              <span className={styles.rail} aria-hidden="true">
                <span className={styles.railTop} />
                <span className={styles.railText}>AUREX · EST. 2015</span>
                <span className={styles.railBottom} />
              </span>

              {/* Image background (low opacity) */}
              <div className={styles.manifestoBg} aria-hidden="true">
                <Image
                  src="/hero/03.jpeg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={styles.manifestoBgImage}
                />
                <div className={styles.manifestoBgScrim} />
              </div>

              {/* Content */}
              <div className={styles.manifestoContent}>
                <span className={styles.manifestoKicker}>
                  From the studio
                </span>

                <blockquote className={styles.quote}>
                  <span className={styles.quoteMark} aria-hidden="true">
                    &ldquo;
                  </span>
                  We don't rush a single panel. A car leaves this studio
                  only when the finish is the way we'd want it on our own.
                </blockquote>

                <div className={styles.signature}>
                  <span className={styles.signatureLine} aria-hidden="true" />
                  <span className={styles.signatureText}>
                    Founders, AUREX
                  </span>
                </div>

                {/* Inline stats */}
                <dl className={styles.inlineStats}>
                  <div>
                    <dt>Since</dt>
                    <dd>2015</dd>
                  </div>
                  <div>
                    <dt>Cars</dt>
                    <dd>
                      <Counter end={500} suffix="+" />
                    </dd>
                  </div>
                  <div>
                    <dt>Warranty</dt>
                    <dd>
                      <Counter end={10} suffix=" yr" />
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ===== BOTTOM — Feature strip ===== */}
        <div className={styles.features}>
          {FEATURES.map((f, i) => (
            <Reveal key={f.num} delay={i * 120}>
              <article className={styles.feature}>
                <div className={styles.featureHead}>
                  <span className={styles.featureNum}>{f.num}</span>
                  <span className={styles.featureLine} />
                </div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDetail}>{f.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
