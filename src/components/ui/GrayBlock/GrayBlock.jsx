import styles from './GrayBlock.module.css';

export default function GrayBlock({ children, className = '' }) {
  return <div className={`${styles.block} ${className}`.trim()}>{children}</div>;
}
