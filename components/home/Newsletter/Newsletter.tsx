"use client";

import { useEffect, useRef, useState } from "react";
import { NEWSLETTER_CONTENT } from "@/config/newsletter";
import styles from "./Newsletter.module.css";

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

/* ---------- Main ---------- */
export default function Newsletter() {
  const { eyebrow, title, lede, benefits, card, footer } =
    NEWSLETTER_CONTENT;

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Simple client-side validation
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email.");
      return;
    }

    // TODO: hook up to your provider (Mailchimp, ConvertKit, Resend, etc.)
    setSubscribed(true);
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="newsletter-title"
      id="newsletter"
    >
      {/* ===== Ambient bg ===== */}
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orbA}`} />
        <div className={`${styles.orb} ${styles.orbB}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={styles.inner}>
        <div className={styles.split}>
          {/* ===== LEFT — Editorial ===== */}
          <div className={styles.left}>
            <Reveal>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                <span>{eyebrow}</span>
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h2 id="newsletter-title" className={styles.title}>
                {title.prefix}{" "}
                <span className={styles.titleAccent}>{title.accent}</span>
                {title.suffix}
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <p className={styles.lede}>{lede}</p>
            </Reveal>

            <ul className={styles.benefits}>
              {benefits.map((b, i) => (
                <Reveal key={b.num} delay={250 + i * 80}>
                  <li className={styles.benefit}>
                    <span className={styles.benefitNum}>{b.num}</span>
                    <div className={styles.benefitBody}>
                      <h3 className={styles.benefitTitle}>{b.title}</h3>
                      <p className={styles.benefitDetail}>{b.detail}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* ===== Perforation (desktop) ===== */}
          <div className={styles.perforation} aria-hidden="true">
            <span className={styles.perfDot} />
            <span className={styles.perfLine} />
            <span className={styles.perfDot} />
          </div>

          {/* ===== RIGHT — Dispatch Card ===== */}
          <Reveal delay={150} className={styles.right}>
            <div className={`${styles.card} ${subscribed ? styles.cardSuccess : ""}`}>
              {/* Card corner accent */}
              <span className={styles.cardCorner} aria-hidden="true" />

              {/* Card top strip */}
              <div className={styles.cardTop}>
                <span className={styles.cardLabel}>{card.label}</span>
                <span className={styles.cardMeta}>
                  {card.volume} · {card.issue}
                </span>
              </div>

              {/* Card body */}
              {!subscribed ? (
                <div className={styles.cardBody}>
                  <h3 className={styles.cardHeading}>{card.heading}</h3>
                  <p className={styles.cardSub}>{card.sub}</p>

                  <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    <div className={styles.inputWrap}>
                      <label htmlFor="newsletter-email" className={styles.srOnly}>
                        Email address
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder={card.inputPlaceholder}
                        className={styles.input}
                        autoComplete="email"
                        aria-invalid={error ? "true" : "false"}
                        aria-describedby={error ? "newsletter-error" : undefined}
                      />
                      <button
                        type="submit"
                        className={styles.submit}
                        aria-label={card.buttonLabel}
                      >
                        <span>{card.buttonLabel}</span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </button>
                    </div>

                    {error && (
                      <p
                        id="newsletter-error"
                        className={styles.error}
                        role="alert"
                      >
                        {error}
                      </p>
                    )}

                    <p className={styles.micro}>{card.microcopy}</p>
                  </form>
                </div>
              ) : (
                <div className={styles.cardSuccessBody}>
                  <span className={styles.successIcon} aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <h3 className={styles.cardHeading}>{card.successTitle}</h3>
                  <p className={styles.cardSub}>{card.successMessage}</p>
                </div>
              )}

              {/* Card footer */}
              <div className={styles.cardFoot}>
                <span>{footer.left}</span>
                <span className={styles.cardFootDivider} aria-hidden="true" />
                <span>{footer.right}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
