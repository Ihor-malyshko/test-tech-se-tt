import styles from './Input.module.css';
import { IconAlert, IconPin } from '@/components/icons/Icons';

export default function Input({
  label,
  error,
  className = '',
  id,
  icon,
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const LeftIcon = icon === 'pin' ? IconPin : null;

  const inputClassName = [
    styles.input,
    LeftIcon && styles.inputWithIcon,
    error && styles.inputError,
    error && styles.inputWithErrorIcon,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className={styles.inputWrap}>
        {LeftIcon && <LeftIcon className={styles.icon} />}
        <input id={inputId} className={inputClassName} {...props} />
        {error && <IconAlert className={styles.errorIcon} />}
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
