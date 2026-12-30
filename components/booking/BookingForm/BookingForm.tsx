"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BOOKING_CONTENT } from "@/config/booking";
import styles from "./BookingForm.module.css";

/* ---------- Helpers ---------- */
function useClickOutside<T extends HTMLElement>(onOutside: () => void) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const handler = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onOutside();
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [onOutside]);

  return ref;
}

function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function toIso(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

/* ---------- Calendar ---------- */
function CalendarPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (iso: string) => void;
}) {
  const initial = value ? new Date(value + "T00:00:00") : new Date();
  const [view, setView] = useState({
    year: initial.getFullYear(),
    month: initial.getMonth(),
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const grid = useMemo(() => {
    const first = new Date(view.year, view.month, 1);
    const startWeekday = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(view.year, view.month, d));
    }
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [view]);

  const prevMonth = () =>
    setView((v) =>
      v.month === 0
        ? { year: v.year - 1, month: 11 }
        : { year: v.year, month: v.month - 1 }
    );

  const nextMonth = () =>
    setView((v) =>
      v.month === 11
        ? { year: v.year + 1, month: 0 }
        : { year: v.year, month: v.month + 1 }
    );

  return (
    <div className={styles.calendar}>
      <div className={styles.calHead}>
        <button type="button" className={styles.calNav} onClick={prevMonth} aria-label="Previous month">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <span className={styles.calTitle}>
          {MONTHS[view.month]} {view.year}
        </span>

        <button type="button" className={styles.calNav} onClick={nextMonth} aria-label="Next month">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className={styles.calWeekdays}>
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className={styles.calGrid}>
        {grid.map((d, i) => {
          if (!d) return <span key={i} className={styles.calEmpty} />;

          const iso = toIso(d);
          const isSelected = iso === value;
          const isPast = d < today;
          const isToday = iso === toIso(today);

          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              onClick={() => onChange(iso)}
              className={`${styles.calDay} ${
                isSelected ? styles.calDaySelected : ""
              } ${isToday && !isSelected ? styles.calDayToday : ""}`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Props ---------- */
type BookingFormProps = {
  /** Pre-selected service id from URL ?service=... */
  initialService?: string;
};

/* ---------- Main ---------- */
export default function BookingForm({ initialService = "" }: BookingFormProps) {
  const { label, ticketNo, services, timeSlots, labels, placeholders, optional, submit } =
    BOOKING_CONTENT.form;

  /* ✅ Validate initial service against available services */
  const validInitial = useMemo(() => {
    if (!initialService) return "";
    return services.some((s) => s.id === initialService) ? initialService : "";
  }, [initialService, services]);

  const [form, setForm] = useState({
    service: validInitial,
    brand: "",
    model: "",
    year: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const set = (key: keyof typeof form, value: string) =>
    setForm((p) => ({ ...p, [key]: value }));

  const [serviceOpen, setServiceOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);

  const serviceRef = useClickOutside<HTMLDivElement>(() =>
    setServiceOpen(false)
  );
  const timeRef = useClickOutside<HTMLDivElement>(() => setTimeOpen(false));
  const dateRef = useClickOutside<HTMLDivElement>(() => setDateOpen(false));

  const selectedService = services.find((s) => s.id === form.service);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: POST to your API / CRM
    console.log("Booking submitted:", form);
  };

  return (
    <form className={styles.card} onSubmit={onSubmit} noValidate>
      <div className={styles.cardTop}>
        <span className={styles.cardLabel}>{label}</span>
        <span className={styles.cardNo}>{ticketNo}</span>
      </div>

      <div className={styles.body}>
        {/* ===== Service dropdown ===== */}
        <div className={styles.field} ref={serviceRef}>
          <label className={styles.fieldLabel}>{labels.service}</label>

          <button
            type="button"
            className={`${styles.select} ${
              serviceOpen ? styles.selectOpen : ""
            }`}
            onClick={() => setServiceOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={serviceOpen}
          >
            {selectedService ? (
              <span className={styles.selectValue}>
                <span>{selectedService.label}</span>
                <span className={styles.selectMeta}>
                  {selectedService.price}
                </span>
              </span>
            ) : (
              <span className={styles.selectPlaceholder}>
                {placeholders.service}
              </span>
            )}
            <svg
              className={`${styles.selectChevron} ${
                serviceOpen ? styles.selectChevronOpen : ""
              }`}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {serviceOpen && (
            <ul className={styles.selectList} role="listbox">
              {services.map((s) => {
                const active = form.service === s.id;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={`${styles.selectOption} ${
                        active ? styles.selectOptionActive : ""
                      }`}
                      onClick={() => {
                        set("service", s.id);
                        setServiceOpen(false);
                      }}
                    >
                      <span>{s.label}</span>
                      <span className={styles.selectMeta}>{s.price}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* ===== Car brand + model ===== */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="brand" className={styles.fieldLabel}>
              {labels.brand}
            </label>
            <input
              id="brand"
              type="text"
              value={form.brand}
              onChange={(e) => set("brand", e.target.value)}
              placeholder={placeholders.brand}
              className={styles.input}
              autoComplete="off"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="model" className={styles.fieldLabel}>
              {labels.model}
            </label>
            <input
              id="model"
              type="text"
              value={form.model}
              onChange={(e) => set("model", e.target.value)}
              placeholder={placeholders.model}
              className={styles.input}
              autoComplete="off"
            />
          </div>
        </div>

        {/* ===== Year ===== */}
        <div className={styles.field}>
          <label htmlFor="year" className={styles.fieldLabel}>
            {labels.year}{" "}
            <span className={styles.optional}>({optional})</span>
          </label>
          <input
            id="year"
            type="text"
            inputMode="numeric"
            value={form.year}
            onChange={(e) => set("year", e.target.value)}
            placeholder={placeholders.year}
            className={styles.input}
            autoComplete="off"
          />
        </div>

        {/* ===== Date + time ===== */}
        <div className={styles.row}>
          <div className={styles.field} ref={dateRef}>
            <label className={styles.fieldLabel}>{labels.date}</label>

            <button
              type="button"
              className={`${styles.select} ${
                dateOpen ? styles.selectOpen : ""
              }`}
              onClick={() => setDateOpen((v) => !v)}
              aria-haspopup="dialog"
              aria-expanded={dateOpen}
            >
              {form.date ? (
                <span className={styles.selectValue}>
                  <span>{formatDate(form.date)}</span>
                </span>
              ) : (
                <span className={styles.selectPlaceholder}>
                  {placeholders.date}
                </span>
              )}
              <svg
                className={`${styles.selectChevron} ${
                  dateOpen ? styles.selectChevronOpen : ""
                }`}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </button>

            {dateOpen && (
              <div className={styles.calPopover} role="dialog">
                <CalendarPicker
                  value={form.date}
                  onChange={(iso) => {
                    set("date", iso);
                    setDateOpen(false);
                  }}
                />
              </div>
            )}
          </div>

          <div className={styles.field} ref={timeRef}>
            <label className={styles.fieldLabel}>{labels.time}</label>

            <button
              type="button"
              className={`${styles.select} ${
                timeOpen ? styles.selectOpen : ""
              }`}
              onClick={() => setTimeOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={timeOpen}
            >
              {form.time ? (
                <span className={styles.selectValue}>
                  <span>{form.time}</span>
                </span>
              ) : (
                <span className={styles.selectPlaceholder}>
                  {placeholders.time}
                </span>
              )}
              <svg
                className={`${styles.selectChevron} ${
                  timeOpen ? styles.selectChevronOpen : ""
                }`}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {timeOpen && (
              <ul className={styles.selectList} role="listbox">
                {timeSlots.map((t) => {
                  const active = form.time === t;
                  return (
                    <li key={t}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={active}
                        className={`${styles.selectOption} ${
                          active ? styles.selectOptionActive : ""
                        }`}
                        onClick={() => {
                          set("time", t);
                          setTimeOpen(false);
                        }}
                      >
                        <span>{t}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* ===== Contact ===== */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="name" className={styles.fieldLabel}>
              {labels.name}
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
            <label htmlFor="phone" className={styles.fieldLabel}>
              {labels.phone}
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder={placeholders.phone}
              className={styles.input}
              autoComplete="tel"
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.fieldLabel}>
            {labels.email}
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

        {/* ===== Notes ===== */}
        <div className={styles.field}>
          <label htmlFor="notes" className={styles.fieldLabel}>
            {labels.notes}{" "}
            <span className={styles.optional}>({optional})</span>
          </label>
          <textarea
            id="notes"
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder={placeholders.notes}
            rows={5}
            className={styles.textarea}
          />
        </div>
      </div>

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

