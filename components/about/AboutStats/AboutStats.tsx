import { ABOUT_PAGE } from "@/config/about";
import styles from "./AboutStats.module.css";

export default function AboutStats() {
  return (
    <dl className={styles.stats}>
      {ABOUT_PAGE.stats.map((s) => (
        <div key={s.label} className={styles.stat}>
          <dt>{s.label}</dt>
          <dd>
            {s.value}
            {s.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
