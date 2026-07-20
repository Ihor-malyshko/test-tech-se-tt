import { useDispatch } from 'react-redux';
import GrayBlock from '@/components/ui/GrayBlock/GrayBlock';
import Button from '@/components/ui/Button/Button';
import { IconClose } from '@/components/icons/Icons';
import { clearFilters, searchCampers } from '@/app/campersSlice';
import styles from './EmptyState.module.css';

function EmptyStateIllustration() {
  return (
    <svg
      className={styles.illustration}
      width="200"
      height="120"
      viewBox="0 0 200 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 85 L55 55 L85 72 L115 45 L145 68 L180 40 L180 95 L20 95 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M0 95 L200 95"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="62"
        y="62"
        width="52"
        height="24"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M114 68 H128 L134 78 V86 H114 V68 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="74" cy="88" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="104" cy="88" r="4" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="72"
        y="58"
        width="14"
        height="8"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="148"
        cy="52"
        r="22"
        stroke="var(--color-button)"
        strokeWidth="2"
      />
      <path
        d="M164 68 L176 80"
        stroke="var(--color-button)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function EmptyState() {
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(clearFilters());
    dispatch(searchCampers());
  };

  return (
    <GrayBlock className={styles.wrapper}>
      <div className={styles.content}>
        <EmptyStateIllustration />
        <h2 className={styles.title}>No campers found</h2>
        <p className={styles.text}>
          We couldn&apos;t find any campers that match your filters. Try adjusting your
          search or clearing some filters.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.clearButton} onClick={handleReset}>
            <IconClose className={styles.clearIcon} />
            Clear filters
          </button>
          <Button variant="primary" size="sm" onClick={handleReset}>
            View all campers
          </Button>
        </div>
      </div>
    </GrayBlock>
  );
}
