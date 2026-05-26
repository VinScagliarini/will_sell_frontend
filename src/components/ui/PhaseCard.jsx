export default function PhaseCard({ num, title, desc, priority = false }) {
  return (
    <div className={`phase-card ${priority ? 'phase-card--priority' : ''}`}>
      <div className="phase-card__num">{num}</div>
      <div className="phase-card__text">
        <strong>{title}</strong>{desc && <> — {desc}</>}
      </div>
      {priority && <span className="phase-card__tag">Priorità</span>}
    </div>
  );
}
