import styles from './HintBar.module.css';

export function HintBar({ text, rule }) {
  if (!text) return null;
  return (
    <aside className={styles.hint} role="note">
      <div className={styles.label}>💡 Hint</div>
      <p className={styles.text}>{text}</p>
      {rule && <div className={styles.rule}>Regola attiva: {rule}</div>}
    </aside>
  );
}
