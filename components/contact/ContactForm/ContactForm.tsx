"use client";

import { useState } from "react";
import { CONTACT_PAGE } from "@/config/contact";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
  const { label, ticketNo, fields, placeholders, subjects, submit } =
    CONTACT_PAGE.form;

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  const set = (key: keyof typeof form, value: string) =>
    setForm((p) => ({ ...p, [key]: value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: POST to your API / CRM
    console.log("Contact form submitted:", form);
  };

  return (
    <form className={styles.card} onSubmit={onSubmit} noValidate>
      {/* Top strip */}
      <div className={styles.cardTop}>
        <span className={styles.cardLabel}>{label}</span>
        <span className={styles.cardNo}>{ticketNo}</span>
      </div>

      <div className={styles.body}>
        {/* Name + email */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="name" className={styles.fieldLabel}>
              {fields.name}
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder={placeholders.name}
              className={styles.input}
              autoComplete="name"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email" className={styles.fieldLabel}>
              {fields.email}
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder={placeholders.email}
              className={styles.input}
              autoComplete="email"
            />
          </div>
        </div>

        {/* Subject */}
        <div className={styles.field}>
          <label htmlFor="subject" className={styles.fieldLabel}>
            {fields.subject}
          </label>
          <select
            id="subject"
            value={form.subject}
            onChange={(e) => set("subject", e.target.value)}
            className={styles.select}
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className={styles.field}>
          <label htmlFor="message" className={styles.fieldLabel}>
            {fields.message}
          </label>
          <textarea
            id="message"
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder={placeholders.message}
            rows={6}
            className={styles.textarea}
          />
        </div>
      </div>

      {/* Footer */}
      <div className={styles.foot}>
        <button type="submit" className={styles.submit}>
          <span>{submit.label}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        <p className={styles.note}>{submit.note}</p>
      </div>
    </form>
  );
}
