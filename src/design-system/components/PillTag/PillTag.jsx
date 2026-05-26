import styles from './PillTag.module.css';

const KNOWN = new Set(['cliente', 'offerta', 'missione']);

export function PillTag({ category, label, children }) {
  const key = (category || '').toLowerCase();
  const variantClass = KNOWN.has(key) ? styles[key] : styles.neutral;
  return (
    <span className={[styles.tag, variantClass].join(' ')}>
      {label || children || category}
    </span>
  );
}
