import { useSelector } from 'react-redux';
import styles from './HomePage.module.css';

export default function HomePage() {
  const initialized = useSelector((state) => state.app.initialized);
  const apiUrl = import.meta.env.VITE_API_URL;

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>App is running</h1>
      <p className={styles.subtitle}>
        Redux initialized: {initialized ? 'yes' : 'no'}
      </p>
      <p className={styles.meta}>
        API URL: {apiUrl || 'not configured'}
      </p>
    </section>
  );
}
