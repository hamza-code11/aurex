"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { GALLERY_PAGE } from "@/config/gallery";
import styles from "./GalleryGrid.module.css";

export default function GalleryGrid() {
  const { items } = GALLERY_PAGE;

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % items.length
    );
  }, [items.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + items.length) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, nextImage, prevImage]);

  const activeItem =
    lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      {/* ============ GRID ============ */}
      <div className={styles.grid}>
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.tile} ${styles[item.size]}`}
            onClick={() => openLightbox(index)}
            aria-label={`Open ${item.title} — ${item.car}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={styles.tileImage}
            />

            <div className={styles.tileScrim} aria-hidden="true" />

            <div className={styles.tileMeta}>
              <span className={styles.tileNum}>{item.id}</span>
              <div className={styles.tileText}>
                <span className={styles.tileTitle}>{item.title}</span>
                <span className={styles.tileCar}>{item.car}</span>
              </div>
            </div>

            <span className={styles.tileExpand} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h6v6M10 14 21 3M3 21l10-10M21 15v6h-6M3 9V3h6" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      {/* ============ LIGHTBOX ============ */}
      {activeItem && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} — ${activeItem.car}`}
          onClick={closeLightbox}
        >
          {/* Close btn */}
          <button
            type="button"
            className={styles.lbClose}
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Prev */}
          {items.length > 1 && (
            <button
              type="button"
              className={`${styles.lbNav} ${styles.lbPrev}`}
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Previous image"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          )}

          {/* Next */}
          {items.length > 1 && (
            <button
              type="button"
              className={`${styles.lbNav} ${styles.lbNext}`}
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          )}

          {/* Content */}
          <div
            className={styles.lbContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.lbImageWrap}>
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 767px) 100vw, 80vw"
                className={styles.lbImage}
              />
            </div>

            <div className={styles.lbMeta}>
              <div className={styles.lbMetaLeft}>
                <span className={styles.lbNum}>{activeItem.id}</span>
                <div>
                  <h3 className={styles.lbTitle}>{activeItem.title}</h3>
                  <p className={styles.lbCar}>{activeItem.car}</p>
                </div>
              </div>

              <div className={styles.lbMetaRight}>
                <span className={styles.lbLabel}>Service</span>
                <span className={styles.lbValue}>{activeItem.service}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}