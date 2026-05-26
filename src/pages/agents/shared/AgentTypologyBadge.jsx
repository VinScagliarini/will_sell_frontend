import styles from './shared.module.css';

const TYPOLOGY_LABELS = {
  orchestrator: { label: 'Orchestratore', color: '#6366f1' },
  scoring:      { label: 'Valutazione',   color: '#10b981' },
  specialist:   { label: 'Specialista',   color: '#f59e0b' },
  data:         { label: 'Dati',          color: '#14b8a6' },
  manager:      { label: 'Manager',       color: '#ec4899' },
  governance:   { label: 'Controllo',     color: '#ef4444' },
};

export function AgentTypologyBadge({ group, size = 'sm' }) {
  const t = TYPOLOGY_LABELS[group];
  if (!t) return null;
  return (
    <span
      className={size === 'sm' ? styles.typologySm : styles.typologyMd}
      style={{
        background: `color-mix(in srgb, ${t.color} 16%, transparent)`,
        color: t.color,
        borderColor: `color-mix(in srgb, ${t.color} 40%, transparent)`,
      }}
    >
      {t.label}
    </span>
  );
}
