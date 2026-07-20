import styles from './FilterButton.module.css';

export default function FilterButton({ label, icon: Icon, active, onClick }) {
  return (
    <button
      type="button"
      className={`${styles.button} ${active ? styles.active : ''}`}
      onClick={onClick}
    >
      {Icon && <Icon className={styles.icon} />}
      <span className={styles.label}>{label}</span>
    </button>
  );
}
