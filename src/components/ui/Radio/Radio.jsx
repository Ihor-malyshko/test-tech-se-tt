import styles from './Radio.module.css';

export default function Radio({
  label,
  checked,
  onChange,
  name,
  value,
  className = '',
}) {
  return (
    <label className={`${styles.label} ${className}`}>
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
