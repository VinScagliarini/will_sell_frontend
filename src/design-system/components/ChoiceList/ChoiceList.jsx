import styles from './ChoiceList.module.css';

export function ChoiceList({ choices, onSelect, label = 'Cosa rispondi?' }) {
  if (!choices || choices.length === 0) return null;
  return (
    <div>
      <span className={styles.label}>{label}</span>
      <div className={styles.list}>
        {choices.map((c) => (
          <button key={c.id} type="button" className={styles.choice} onClick={() => onSelect(c)}>
            {c.text}
          </button>
        ))}
      </div>
    </div>
  );
}
