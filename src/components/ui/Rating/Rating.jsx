import { IconStar } from '@/components/icons/Icons';
import styles from './Rating.module.css';

export default function Rating({ value, reviewCount, variant = 'compact' }) {
  if (variant === 'compact') {
    return (
      <div className={styles.rating}>
        <IconStar className={styles.starIcon} />
        <span className={styles.count}>
          {value} ({reviewCount} Reviews)
        </span>
      </div>
    );
  }

  const stars = Array.from({ length: 5 }, (_, index) => {
    const filled = index < Math.round(value);
    return (
      <span key={index} className={filled ? styles.starFilled : styles.star}>
        ★
      </span>
    );
  });

  return (
    <div className={styles.rating}>
      <div className={styles.stars}>{stars}</div>
      {reviewCount !== undefined && (
        <span className={styles.count}>
          {value} ({reviewCount} Reviews)
        </span>
      )}
    </div>
  );
}
