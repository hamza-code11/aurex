"use client";

import { useState } from "react";
import { CONTACT_PAGE } from "@/config/contact";
import styles from "./ContactFaq.module.css";

export default function ContactFaq() {
  const { eyebrow, title, items } = CONTACT_PAGE.faq;
  const [openId, setOpenId] = useState<number | null>(0);

  const toggle = (i: number) =>
    setOpenId((prev) => (prev === i ? null : i));

  return (
    <section className={styles.section} aria-labelledby="contact-faq-title">
      <header className={styles.header}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>
        <h2 id="contact-faq-title" className={styles.title}>
          {title}
        </h2>
      </header>

      <ul className={styles.list}>
        {items.map((item, i) => {
          const isOpen = openId === i;
          return (
            <li
              key={item.q}
              className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
            >
              <button
                type="button"
                className={styles.trigger}
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
              >
                <span className={styles.q}>{item.q}</span>
                <span className={styles.icon} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>

              <div className={styles.answerWrap}>
                <div className={styles.answerInner}>
                  <p className={styles.answer}>{item.a}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
