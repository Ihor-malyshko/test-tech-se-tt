import { Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <span className={styles.logo}>test-tech-se-tt</span>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
