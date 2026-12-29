import { BRAND } from "@/config/brand";
import { CONTACT_PAGE } from "@/config/contact";
import styles from "./ContactInfo.module.css";

/* ---------- Icons ---------- */
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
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
export default function ContactInfo() {
  const { eyebrow, title, items, hoursLabel, socialsLabel } =
    CONTACT_PAGE.info;

  /* Socials with real URL check */
  const socialLinks = [
    { key: "instagram", label: "Instagram", href: BRAND.social.instagram, icon: <InstagramIcon /> },
    { key: "facebook", label: "Facebook", href: BRAND.social.facebook, icon: <FacebookIcon /> },
    { key: "whatsapp", label: "WhatsApp", href: BRAND.social.whatsapp, icon: <WhatsAppIcon /> },
  ].filter((s) => {
    if (!s.href) return false;
    if (s.href.includes("...")) return false;
    return true;
  });

  const openDays = BRAND.workingHours.days.filter(
    (d) => !d.closed && d.open && d.close
  );
  const closedDays = BRAND.workingHours.days.filter((d) => d.closed);

  return (
    <aside className={styles.info}>
      {/* Heading */}
      <header className={styles.head}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span>{eyebrow}</span>
        </span>
        <h2 className={styles.title}>{title}</h2>
      </header>

      {/* Contact items */}
      <ul className={styles.items}>
        {items.map((item) => {
          const icon =
            item.key === "phone"
              ? <PhoneIcon />
              : item.key === "email"
              ? <MailIcon />
              : <PinIcon />;

          const value =
            item.key === "phone"
              ? BRAND.phone
              : item.key === "email"
              ? BRAND.email
              : BRAND.shop;

          const href =
            item.key === "phone"
              ? `tel:${BRAND.phone.replace(/\s+/g, "")}`
              : item.key === "email"
              ? `mailto:${BRAND.email}`
              : BRAND.shop
              ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.shop)}`
              : undefined;

          if (!value) return null;

          return (
            <li key={item.key} className={styles.item}>
              <span className={styles.itemIcon}>{icon}</span>
              <div className={styles.itemBody}>
                <span className={styles.itemLabel}>{item.label}</span>
                {href ? (
                  <a
                    href={href}
                    className={styles.itemLink}
                    target={item.key === "shop" ? "_blank" : undefined}
                    rel={item.key === "shop" ? "noopener noreferrer" : undefined}
                  >
                    {value}
                  </a>
                ) : (
                  <span className={styles.itemValue}>{value}</span>
                )}
                {item.note && (
                  <span className={styles.itemNote}>{item.note}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {/* Hours */}
      {openDays.length > 0 && (
        <div className={styles.hours}>
          <span className={styles.hoursLabel}>
            <ClockIcon />
            {hoursLabel}
          </span>

          <div className={styles.hoursSummary}>
            <span className={styles.hoursDay}>
              {openDays[0].day.slice(0, 3)} –{" "}
              {openDays[openDays.length - 1].day.slice(0, 3)}
            </span>
            <span className={styles.hoursTime}>
              {openDays[0].open} – {openDays[0].close}
            </span>
          </div>

          {closedDays.length > 0 && (
            <span className={styles.hoursNote}>
              Closed {closedDays.map((d) => d.day).join(", ")}
            </span>
          )}
        </div>
      )}

      {/* Socials */}
      {socialLinks.length > 0 && (
        <div className={styles.socials}>
          <span className={styles.hoursLabel}>{socialsLabel}</span>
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
    </aside>
  );
}
