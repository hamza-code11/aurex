"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/config/brand";
import { PRIVACY_PAGE } from "@/config/privacy";
import styles from "./PrivacyContent.module.css";

export default function PrivacyContent() {
  const { toc, sections } = PRIVACY_PAGE;

  /* ✅ explicit string type — allows switching between section ids */
  const [activeId, setActiveId] = useState<string>(sections[0].id);

  /* Scroll-spy */
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;

      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(s.id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );

      io.observe(el);
      observers.push(io);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  return (
    <div className={styles.layout}>
      {/* ===== LEFT: TOC ===== */}
      <aside className={styles.toc}>
        <span className={styles.tocLabel}>{toc.label}</span>

        <nav aria-label="Table of contents">
          <ol className={styles.tocList}>
            {sections.map((s) => {
              const isActive = s.id === activeId;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`${styles.tocLink} ${
                      isActive ? styles.tocLinkActive : ""
                    }`}
                  >
                    <span className={styles.tocNum}>{s.num}</span>
                    <span className={styles.tocTitle}>{s.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </aside>

      {/* ===== RIGHT: Sections ===== */}
      <div className={styles.content}>
        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className={styles.section}
            aria-labelledby={`${s.id}-title`}
          >
            <div className={styles.sectionHead}>
              <span className={styles.sectionNum}>{s.num}</span>
              <h2 id={`${s.id}-title`} className={styles.sectionTitle}>
                {s.title}
              </h2>
            </div>

            <div className={styles.sectionBody}>
              {s.paragraphs.map((p, i) => (
                <p key={i} className={styles.paragraph}>
                  {p}
                </p>
              ))}

              {"list" in s && s.list && s.list.length > 0 && (
                <ul className={styles.list}>
                  {s.list.map((item, i) => (
                    <li key={i} className={styles.listItem}>
                      <span className={styles.listDot} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {"closing" in s && s.closing && (
                <p className={styles.paragraph}>{s.closing}</p>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

