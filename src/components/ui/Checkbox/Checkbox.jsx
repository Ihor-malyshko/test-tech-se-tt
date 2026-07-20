import styles from './Checkbox.module.css';

export default function Checkbox({ label, checked, onChange, name, value }) {
  return (
    <label className={styles.label}>
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        onChange={onChange}
        name={name}
        value={value}
      />
      <span className={styles.box} />
      <span className={styles.text}>{label}</span>
    </label>
  );
}
