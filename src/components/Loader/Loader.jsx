import styles from './Loader.module.css';

export default function Loader({ message = 'Loading trucks... Please wait a moment.' }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.spinner} />
        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
}
