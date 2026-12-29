"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES_PAGE } from "@/config/services";
import styles from "./ServicesGallery.module.css";

export default function ServicesGallery() {
  const { services } = SERVICES_PAGE;
  const [activeId, setActiveId] = useState<string>(services[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const currentId = hoveredId ?? activeId;
  const active = services.find((s) => s.id === currentId) ?? services[0];

  return (
    <div className={styles.wrap}>
      {/* ============ TOP — BIG VISUAL BANNER ============ */}
      <div className={styles.banner}>
        {/* Image layers */}
        {services.map((s) => (
          <div
            key={s.id}
            className={`${styles.bannerSlide} ${
              s.id === currentId ? styles.bannerSlideActive : ""
            }`}
            aria-hidden={s.id !== currentId}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              sizes="100vw"
              className={styles.bannerImage}
            />
          </div>
        ))}

        {/* Scrim */}
        <div className={styles.bannerScrim} />

        {/* Overlay meta */}
        <div className={styles.bannerMeta}>
          <div className={styles.bannerLeft}>
            <span className={styles.bannerNum}>{active.num}</span>
            <span className={styles.bannerTag}>{active.tag}</span>
          </div>

          <h2 className={styles.bannerTitle}>{active.title}</h2>
        </div>
      </div>

      {/* ============ BOTTOM — EDITORIAL SPLIT ============ */}
      <div className={styles.split}>
        {/* ---- LEFT: numbered tabs ---- */}
        <nav className={styles.tabs} aria-label="Services">
          <ul className={styles.tabList}>
            {services.map((s) => {
              const isActive = s.id === currentId;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`${styles.tab} ${
                      isActive ? styles.tabActive : ""
                    }`}
                    onClick={() => setActiveId(s.id)}
                    onMouseEnter={() => setHoveredId(s.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setActiveId(s.id)}
                    aria-pressed={s.id === activeId}
                  >
                    <span className={styles.tabNum}>{s.num}</span>
                    <span className={styles.tabTitle}>{s.title}</span>
                    <span className={styles.tabPrice}>{s.price}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ---- RIGHT: detail sheet ---- */}
        <div className={styles.detail} key={active.id}>
          {/* Meta row */}
          <div className={styles.detailMeta}>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Price</span>
              <span className={styles.metaValue}>{active.price}</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Duration</span>
              <span className={styles.metaValue}>{active.duration}</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Service</span>
              <span className={styles.metaValue}>0{services.indexOf(active) + 1} / 06</span>
            </div>
          </div>

          {/* Short lede */}
          <p className={styles.detailShort}>{active.short}</p>

          {/* Long detail */}
          <p className={styles.detailLong}>{active.detail}</p>

          {/* Features */}
          <div className={styles.featuresWrap}>
            <span className={styles.featuresLabel}>What's included</span>
            <ul className={styles.features}>
              {active.features.map((f) => (
                <li key={f} className={styles.feature}>
                  <span className={styles.featureDot} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className={styles.detailActions}>
            <Link href={active.href} className={styles.primary}>
              <span>Book this service</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>

            <Link href="/contact" className={styles.secondary}>
              Ask a question
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
