"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Services.module.css";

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

/* ---------- Services ---------- */
const SERVICES = [
  {
    title: "Paint Protection Film",
    detail:
      "Self-healing polyurethane film — invisible armour against stone chips, scratches and UV. Full-front, track-pack or full-body installs.",
    image: "/services/ppf.webp",
    href: "/services/ppf",
    meta: ["8.0 mil thickness", "10-year warranty", "Self-healing"],
  },
  {
    title: "Ceramic Coating",
    detail:
      "Deep gloss, hydrophobic finish that chemically bonds to paint — easier washes, lasting shine, UV-resistant.",
    image: "/services/Ceramic.webp",
    href: "/services/ceramic",
    meta: ["9H hardness", "Hydrophobic", "5-year durability"],
  },
  {
    title: "Paint Correction",
    detail:
      "Multi-stage machine polishing that removes swirls, oxidation and light scratches — restores depth and clarity.",
    image: "/services/Correction.webp",
    href: "/services/paint-correction",
    meta: ["1–3 stage", "Swirl-free", "Gloss enhancement"],
  },
  {
    title: "Interior Detailing",
    detail:
      "Leather care, fabric extraction and panel-safe cleaning — every surface, hand-finished, factory-fresh.",
    image: "/services/Interior.webp",
    href: "/services/interior",
    meta: ["Leather care", "Extraction", "Odour removal"],
  },
  {
    title: "Window Tinting",
    detail:
      "Ceramic and hybrid films for heat rejection, privacy and UV protection — legal shades, factory-clean install.",
    image: "/services/tinting.webp",
    href: "/services/tinting",
    meta: ["Heat rejection", "UV block", "Legal shades"],
  },
  {
    title: "Maintenance Wash",
    detail:
      "Hand wash, decontamination and film-safe sealant — keeps your finish concourse-ready between full details.",
    image: "/services/Wash.webp",
    href: "/services/maintenance",
    meta: ["Hand wash", "Decon", "Film-safe"],
  },
];

/* ---------- Main ---------- */
export default function Services() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const currentIndex = hovered !== null ? hovered : active;

  return (
    <section className={styles.section} aria-labelledby="services-title" id="services">
      {/* ===== Ambient bg ===== */}
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        {/* ===== Header — 2-line heading + view all ===== */}
        <Reveal>
          <div className={styles.header}>
            <h2 id="services-title" className={styles.title}>
              Six services.{" "}
              <span className={styles.titleAccent}>One</span> obsession.
            </h2>

            <Link href="/services" className={styles.viewAll}>
              <span>View all</span>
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

        {/* ===== Editorial list + preview ===== */}
        <div className={styles.layout}>
          {/* ---- LIST (left) ---- */}
          <ol className={styles.list}>
            {SERVICES.map((s, i) => {
              const isActive = currentIndex === i;
              return (
                <Reveal key={s.title} delay={i * 60}>
                  <li
                    className={`${styles.row} ${
                      isActive ? styles.rowActive : ""
                    }`}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setActive(i)}
                  >
                    <Link href={s.href} className={styles.rowLink}>
                      {/* Title + arrow row */}
                      <div className={styles.rowHead}>
                        <h3 className={styles.rowTitle}>{s.title}</h3>

                        <span className={styles.rowArrow} aria-hidden="true">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17 17 7M7 7h10v10" />
                          </svg>
                        </span>
                      </div>

                      {/* Info — collapsed by default, expands on hover */}
                      <div className={styles.rowInfo}>
                        <div className={styles.rowInfoInner}>
                          <p className={styles.rowDetail}>{s.detail}</p>
                          <div className={styles.rowFeatures}>
                            {s.meta.map((m) => (
                              <span key={m} className={styles.rowFeature}>
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Mobile preview image */}
                      <div className={styles.rowMobileImage}>
                        <Image
                          src={s.image}
                          alt={s.title}
                          fill
                          sizes="(max-width: 1023px) 100vw, 0px"
                          className={styles.rowMobileImageImg}
                        />
                      </div>
                    </Link>
                  </li>
                </Reveal>
              );
            })}
          </ol>

          {/* ---- PREVIEW (right, sticky, desktop only) ---- */}
          <div className={styles.preview} aria-hidden="true">
            <div className={styles.previewFrame}>
              {SERVICES.map((s, i) => (
                <div
                  key={s.title}
                  className={`${styles.previewSlide} ${
                    i === currentIndex ? styles.previewSlideActive : ""
                  }`}
                >
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 0px, 42vw"
                    className={styles.previewImage}
                  />
                  <div className={styles.previewScrim} />
                  <div className={styles.previewLabel}>
                    <span className={styles.previewName}>{s.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
