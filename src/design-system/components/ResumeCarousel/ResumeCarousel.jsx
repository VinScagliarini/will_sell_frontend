import { ResumeCard } from '../ResumeCard/ResumeCard.jsx';
import styles from './ResumeCarousel.module.css';

export function ResumeCarousel({ title = 'Riprendi i tuoi allenamenti', sessions = [], onSelect }) {
  if (!sessions.length) return null;

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <div className={styles.icon} aria-hidden>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="6" width="13" height="2" rx="1" fill="currentColor"/>
            <rect x="3" y="11" width="13" height="2" rx="1" fill="currentColor"/>
            <rect x="3" y="16" width="8" height="2" rx="1" fill="currentColor"/>
            <path d="M18 13l4 3-4 3v-6z" fill="currentColor"/>
          </svg>
        </div>
        <h2 className={styles.title}>{title}</h2>
      </header>

      <div className={styles.carousel} role="list">
        {sessions.map((s) => (
          <div key={s.id || s.scenario_id} role="listitem" className={styles.item}>
            <ResumeCard
              category={s.category || s.type}
              title={s.title}
              description={s.description}
              lastPlayed={s.lastPlayed || s.last_played_at}
              completionPct={s.completionPct ?? s.completion_pct}
              onClick={onSelect ? () => onSelect(s.id || s.scenario_id) : undefined}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
