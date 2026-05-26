import styles from './BriefCard.module.css';

export function BriefCard({ buyerName, buyerRole, context, objective, rules }) {
  return (
    <article className={styles.card}>
      <div className={styles.section}>
        <span className={styles.label}>Chi hai davanti</span>
        <p className={styles.value}>{buyerName}{buyerRole ? ` — ${buyerRole}` : ''}</p>
      </div>
      <div className={styles.section}>
        <span className={styles.label}>Contesto</span>
        <p className={styles.value}>{context}</p>
      </div>
      <div className={styles.section}>
        <span className={styles.label}>Il tuo obiettivo</span>
        <p className={styles.value}>{objective}</p>
      </div>
      <div className={styles.section}>
        <span className={styles.label}>Regole del gioco</span>
        <ul className={styles.rules}>
          {rules.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      </div>
    </article>
  );
}
