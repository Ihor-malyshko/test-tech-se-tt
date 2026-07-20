import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button/Button';
import styles from './HomePage.module.css';

const HERO_IMAGE = 'https://ftp.goit.study/img/campers-test-task/2-1.webp';

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <img src={HERO_IMAGE} alt="" className={styles.heroImage} />
      <div className={styles.overlay} />
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>Campers of your dreams</h1>
          <p className={styles.subtitle}>
            You can find everything you want in our catalog
          </p>
          <Link to="/catalog">
            <Button>View Now</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
