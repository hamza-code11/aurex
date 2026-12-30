import Link from "next/link";
import { BRAND } from "@/config/brand";
import BrandLogo from "@/components/ui/BrandLogo";
import styles from "./Footer.module.css";

/* ---------- Link groups ---------- */
const SERVICES = [
  { label: "Paint Protection Film (PPF)", href: "/services" },
  { label: "Ceramic Coating", href: "/services" },
  { label: "Paint Correction", href: "/services" },
  { label: "Interior Detailing", href: "/services" },
  { label: "Window Tinting", href: "/services" },
  { label: "Maintenance Wash", href: "/services" },
];

const COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SUPPORT = [
  { label: "Book Appointment", href: "/booking" },
  { label: "FAQs", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

/* ---------- Social icons ---------- */
const SOCIALS = [
  {
    key: "instagram" as const,
    label: "Instagram",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    key: "facebook" as const,
    label: "Facebook",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    key: "whatsapp" as const,
    label: "WhatsApp",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

/** Only render socials that have a real URL configured */
const activeSocials = SOCIALS.filter((s) => {
  const url = BRAND.social[s.key];
  return Boolean(url && !url.includes("..."));
});

/** Format working hours summary + first open day if available */
function getHoursText() {
  const { summary, days } = BRAND.workingHours;
  const openDays = days.filter((d) => !d.closed && d.open && d.close);

  if (!openDays.length) return summary;

  const first = openDays[0];
  const last = openDays[openDays.length - 1];

  if (openDays.length === 1) {
    return `${first.day} · ${first.open} – ${first.close}`;
  }
  return `${first.day.slice(0, 3)} – ${last.day.slice(0, 3)} · ${first.open} – ${first.close}`;
}

export default function Footer() {
  const year = new Date().getFullYear();
  const hoursText = getHoursText();

  return (
    <footer className={styles.footer}>
      {/* ===== Main footer ===== */}
      <div className={styles.main}>
        <div className={styles.grid}>
          {/* ===== Brand column ===== */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label={BRAND.name}>
              <BrandLogo height={44} theme="dark" />
            </Link>

            <p className={styles.about}>
              Premium Paint Protection Film, ceramic coating and automotive
              detailing crafted for enthusiasts who demand perfection.
            </p>

            {activeSocials.length > 0 && (
              <div className={styles.socials}>
                {activeSocials.map((s) => (
                  <a
                    key={s.key}
                    href={BRAND.social[s.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={styles.social}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* ===== Services ===== */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Services</h3>
            <ul className={styles.list}>
              {SERVICES.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={styles.link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Company ===== */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Company</h3>
            <ul className={styles.list}>
              {COMPANY.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={styles.link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Support ===== */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Support</h3>
            <ul className={styles.list}>
              {SUPPORT.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={styles.link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Contact — from BRAND ===== */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Get in Touch</h3>
            <ul className={styles.contactList}>
              {BRAND.shop && (
                <li>
                  <span className={styles.contactLabel}>Address</span>
                  <span className={styles.contactValue}>{BRAND.shop}</span>
                </li>
              )}

              {BRAND.phone && (
                <li>
                  <span className={styles.contactLabel}>Phone</span>
                  <a
                    href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                    className={styles.contactValueLink}
                  >
                    {BRAND.phone}
                  </a>
                </li>
              )}

              {BRAND.email && (
                <li>
                  <span className={styles.contactLabel}>Email</span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className={styles.contactValueLink}
                  >
                    {BRAND.email}
                  </a>
                </li>
              )}

              {hoursText && (
                <li>
                  <span className={styles.contactLabel}>Hours</span>
                  <span className={styles.contactValue}>{hoursText}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* ===== Bottom bar ===== */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copy}>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <div className={styles.legal}>
            <Link href="/privacy" className={styles.legalLink}>
              Privacy
            </Link>
            <Link href="/terms" className={styles.legalLink}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}