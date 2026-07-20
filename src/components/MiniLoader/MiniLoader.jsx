import styles from './MiniLoader.module.css';

export default function MiniLoader({ label = 'Loading...' }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite" aria-busy="true">
      <div className={styles.spinner} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
