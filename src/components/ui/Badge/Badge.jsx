import styles from './Badge.module.css';

export default function Badge({ children, icon: Icon }) {
  return (
    <span className={styles.badge}>
      {Icon && <Icon className={styles.icon} aria-hidden="true" />}
      {children}
    </span>
  );
}
