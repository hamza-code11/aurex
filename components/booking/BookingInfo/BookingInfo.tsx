import { BRAND } from "@/config/brand";
import { BOOKING_CONTENT } from "@/config/booking";
import styles from "./BookingInfo.module.css";

/* ---------- Icons ---------- */
function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

/* Social icons */
function FacebookIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

/* ---------- Component ---------- */
export default function BookingInfo() {
  const { points, hours, contact } = BOOKING_CONTENT.left;

  const socialLinks = [
    { key: "facebook", label: "Facebook", href: BRAND.social.facebook, icon: <FacebookIcon /> },
    { key: "instagram", label: "Instagram", href: BRAND.social.instagram, icon: <InstagramIcon /> },
    { key: "whatsapp", label: "WhatsApp", href: BRAND.social.whatsapp, icon: <WhatsAppIcon /> },
  ].filter((s) => Boolean(s.href));

  return (
    <aside className={styles.info}>
      {/* ===== Trust points ===== */}
      <ul className={styles.points}>
        {points.map((p) => (
          <li key={p.title} className={styles.point}>
            <span className={styles.pointDot} aria-hidden="true" />
            <div className={styles.pointBody}>
              <strong className={styles.pointTitle}>{p.title}</strong>
              <span className={styles.pointDetail}>{p.detail}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* ===== Hours ===== */}
      <div className={styles.block}>
        <span className={styles.blockLabel}>{hours.label}</span>
        <div className={styles.iconRow}>
          <span className={styles.iconBox}>
            <ClockIcon />
          </span>
          <div className={styles.iconBody}>
            <span className={styles.blockValue}>{hours.value}</span>
            {hours.note && (
              <span className={styles.blockNote}>{hours.note}</span>
            )}
          </div>
        </div>
      </div>

      {/* ===== Contact ===== */}
      <div className={styles.block}>
        <span className={styles.blockLabel}>{contact.label}</span>
        <strong className={styles.contactTitle}>{contact.title}</strong>
        <p className={styles.contactNote}>{contact.note}</p>

        <ul className={styles.contactList}>
          {/* Phone */}
          {BRAND.phone && (
            <li className={styles.contactItem}>
              <span className={styles.iconBox}>
                <PhoneIcon />
              </span>
              <div className={styles.iconBody}>
                <span className={styles.contactItemLabel}>
                  {contact.phoneLabel}
                </span>
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                  className={styles.contactLink}
                >
                  {BRAND.phone}
                </a>
              </div>
            </li>
          )}

          {/* Email */}
          {BRAND.email && (
            <li className={styles.contactItem}>
              <span className={styles.iconBox}>
                <MailIcon />
              </span>
              <div className={styles.iconBody}>
                <span className={styles.contactItemLabel}>
                  {contact.emailLabel}
                </span>
                <a
                  href={`mailto:${BRAND.email}`}
                  className={styles.contactLink}
                >
                  {BRAND.email}
                </a>
              </div>
            </li>
          )}

          {/* Address */}
          {BRAND.shop && (
            <li className={styles.contactItem}>
              <span className={styles.iconBox}>
                <PinIcon />
              </span>
              <div className={styles.iconBody}>
                <span className={styles.contactItemLabel}>
                  {contact.addressLabel}
                </span>
                <span className={styles.contactText}>{BRAND.shop}</span>
              </div>
            </li>
          )}
        </ul>

        {/* Socials */}
        {socialLinks.length > 0 && (
          <div className={styles.socialBlock}>
            <span className={styles.contactItemLabel}>
              {contact.socialLabel}
            </span>
            <div className={styles.socialRow}>
              {socialLinks.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={styles.socialBtn}
                >
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
