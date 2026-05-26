import { PillTag } from '../PillTag/PillTag.jsx';
import styles from './ResumeCard.module.css';

const CATEGORY_LABELS = { cliente: 'Cliente', offerta: 'Offerta', missione: 'Missione' };

export function ResumeCard({
  category = 'offerta',
  title,
  description,
  lastPlayed,
  completionPct = 0,
  onClick,
}) {
  const safePct = Math.max(0, Math.min(100, Number(completionPct) || 0));
  const className = [styles.card, styles[category]].filter(Boolean).join(' ');

  return (
    <article
      className={className}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
    >
      <div className={styles.header}>
        <PillTag category={category} label={CATEGORY_LABELS[category] || category} />
        <span className={styles.arrow} aria-hidden>→</span>
      </div>
      <div className={styles.body}>
        {title && <h3 className={styles.title}>{title}</h3>}
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <div className={styles.footer}>
        {lastPlayed && <span className={styles.lastPlayed}>Ultima: {lastPlayed}</span>}
        <div className={styles.progressTrack} aria-label={`Completamento ${safePct}%`}>
          <div className={styles.progressFill} style={{ width: `${safePct}%` }} />
        </div>
      </div>
    </article>
  );
}
