import { ProgressBar } from '../ProgressBar/ProgressBar.jsx';
import styles from './SessionStartCard.module.css';

export function SessionStartCard({
  title = 'Parti con la tua sessione quotidiana',
  progressLabel = 'Punteggio generale:',
  progressValue = 78,
  iconLabel = 'WS',
  onClick,
}) {
  return (
    <article className={styles.card} onClick={onClick} role={onClick ? 'button' : undefined}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.icon} aria-hidden>{iconLabel}</div>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <span className={styles.arrow} aria-hidden>→</span>
      </div>
      <ProgressBar value={progressValue} label={progressLabel} />
    </article>
  );
}
