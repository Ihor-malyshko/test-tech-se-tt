import styles from './Loader.module.css';

export default function Loader({
  title = 'Loading tracks...',
  message = 'Please wait while we fetch the best travel trucks for you',
}) {
  return (
    <div className={styles.overlay} role="status" aria-live="polite" aria-busy="true">
      <div className={styles.modal}>
        <div className={styles.spinner} aria-hidden="true" />
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
}
