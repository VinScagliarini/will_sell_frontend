import styles from './ProgressBar.module.css';

export function ProgressBar({ value = 0, label, showValue = true, valueSuffix = '%' }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={styles.wrap}>
      {(label || showValue) && (
        <div className={styles.row}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && <span className={styles.value}>{pct}{valueSuffix}</span>}
        </div>
      )}
      <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
