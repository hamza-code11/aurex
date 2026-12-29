import styles from "./AmbientBackground.module.css";

type Props = {
  /** Show gold orb top-left (default: true) */
  gold?: boolean;
  /** Show cool orb bottom-right (default: true) */
  cool?: boolean;
};

export default function AmbientBackground({
  gold = true,
  cool = true,
}: Props) {
  return (
    <div className={styles.wrap} aria-hidden="true">
      {gold && <div className={`orb orb-gold ${styles.orbA}`} />}
      {cool && <div className={`orb orb-cool ${styles.orbB}`} />}
      <div className={styles.grid} />
      <div className="noise-overlay" />
    </div>
  );
}
