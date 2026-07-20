import styles from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={styles.empty}>
      <div className={styles.icon}>⛺</div>
      <h2 className={styles.title}>No campers found</h2>
      <p className={styles.text}>Try adjusting your filters to find available campers.</p>
    </div>
  );
}
