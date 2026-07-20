import GrayBlock from '@/components/ui/GrayBlock/GrayBlock';
import styles from './ReviewCard.module.css';

function ReviewStars({ value }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={index < value ? styles.starFilled : styles.star}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function ReviewCard({ review }) {
  return (
    <GrayBlock>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.avatar}>{getInitials(review.reviewer_name)}</div>
          <div className={styles.meta}>
            <span className={styles.name}>{review.reviewer_name}</span>
            <ReviewStars value={review.reviewer_rating} />
          </div>
        </div>
        <p className={styles.comment}>{review.comment}</p>
      </div>
    </GrayBlock>
  );
}
