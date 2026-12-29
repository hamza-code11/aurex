"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Testimonials.module.css";
import { TESTIMONIALS_CONTENT } from "@/config/testimonials";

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

/* ---------- Stars ---------- */
function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill={i < count ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 2 15 8 22 9 17 14 18 21 12 18 6 21 7 14 2 9 9 8 12 2" />
        </svg>
      ))}
    </span>
  );
}

/* ---------- Counter ---------- */
function Counter({
  end,
  suffix = "",
  duration = 1600,
  decimal = false,
}: {
  end: number;
  suffix?: string;
  duration?: number;
  decimal?: boolean;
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
            setValue(end * eased);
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
      {decimal ? value.toFixed(1) : Math.round(value)}
      {suffix}
    </span>
  );
}

/* ---------- Main ---------- */
export default function Testimonials() {
  const { eyebrow, title, lede, entries, stats } = TESTIMONIALS_CONTENT;

  /* ✅ explicit string type — allows switching between "01" | "02" | ... */
  const [activeId, setActiveId] = useState<string>(entries[0].id);

  const active = entries.find((e) => e.id === activeId) ?? entries[0];

  return (
    <section
      className={styles.section}
      aria-labelledby="testimonials-title"
      id="testimonials"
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
        <Reveal>
          <div className={styles.header}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              <span>{eyebrow}</span>
            </span>
            <h2 id="testimonials-title" className={styles.title}>
              {title.prefix}{" "}
              <span className={styles.titleAccent}>{title.accent}</span>
              {title.suffix}
            </h2>
            <p className={styles.lede}>{lede}</p>
          </div>
        </Reveal>

        {/* ===== Ledger ===== */}
        <div className={styles.ledger}>
          {/* ---- LEFT: Index list ---- */}
          <div className={styles.index}>
            <span className={styles.spine} aria-hidden="true">
              <span className={styles.spineText}>AUREX · CLIENT LEDGER</span>
              <span className={styles.spineLine} />
            </span>

            <ul className={styles.indexList}>
              {entries.map((e) => {
                const isActive = e.id === activeId;
                return (
                  <li key={e.id}>
                    <button
                      type="button"
                      className={`${styles.indexBtn} ${
                        isActive ? styles.indexBtnActive : ""
                      }`}
                      onClick={() => setActiveId(e.id)}
                      aria-pressed={isActive}
                    >
                      <span className={styles.indexNum}>{e.id}</span>
                      <span className={styles.indexMeta}>
                        <span className={styles.indexName}>{e.name}</span>
                        <span className={styles.indexCar}>{e.car}</span>
                      </span>
                      <span className={styles.indexYear}>{e.year}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ---- RIGHT: Active testimonial ---- */}
          <div className={styles.stage} aria-live="polite">
            <article key={active.id} className={styles.entry}>
              <span className={styles.quoteMark} aria-hidden="true">
                &ldquo;
              </span>

              <span className={styles.bigNum} aria-hidden="true">
                {active.id}
              </span>

              <blockquote className={styles.quote}>
                {active.quote}
              </blockquote>

              <div className={styles.meta}>
                <div className={styles.metaPrimary}>
                  <span className={styles.monogram}>{active.initials}</span>
                  <div className={styles.metaAuthor}>
                    <strong className={styles.name}>{active.name}</strong>
                    <span className={styles.car}>{active.car}</span>
                  </div>
                </div>

                <div className={styles.metaSecondary}>
                  <span className={styles.metaLabel}>Service</span>
                  <span className={styles.metaValue}>{active.service}</span>
                </div>

                <div className={styles.metaSecondary}>
                  <span className={styles.metaLabel}>Date</span>
                  <span className={styles.metaValue}>{active.date}</span>
                </div>
              </div>

              <div className={styles.rating}>
                <Stars count={active.rating} />
                {active.verified && (
                  <span className={styles.verified}>
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Verified owner
                  </span>
                )}
              </div>
            </article>
          </div>
        </div>

        {/* ===== Stats bar ===== */}
        <Reveal delay={150}>
          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt>{s.label}</dt>
                <dd>
                  <Counter
                    end={parseFloat(s.value)}
                    suffix={s.suffix}
                    decimal={s.decimal}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
