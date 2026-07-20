import styles from './Input.module.css';
import { IconPin } from '@/components/icons/Icons';

export default function Input({
  label,
  error,
  className = '',
  id,
  icon,
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const Icon = icon === 'pin' ? IconPin : null;

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className={styles.inputWrap}>
        {Icon && <Icon className={styles.icon} />}
        <input
          id={inputId}
          className={`${styles.input} ${Icon ? styles.inputWithIcon : ''} ${error ? styles.inputError : ''}`}
          {...props}
        />
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
