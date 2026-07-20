import styles from './Radio.module.css';

export default function Radio({ label, checked, onChange, name, value }) {
  return (
    <label className={styles.label}>
      <input
        type="radio"
        className={styles.input}
        checked={checked}
        onChange={onChange}
        name={name}
        value={value}
      />
      <span className={styles.circle} />
      <span className={styles.text}>{label}</span>
    </label>
  );
}
