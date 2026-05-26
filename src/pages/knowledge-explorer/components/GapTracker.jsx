export default function GapTracker({ gaps }) {
  // Supporta sia stringhe semplici (legacy) che oggetti {text, status, covered_by}
  const normalized = gaps.map(g =>
    typeof g === 'string'
      ? { text: g, status: 'da_coprire', covered_by: '' }
      : g
  );

  const total = normalized.length;
  const coperto = normalized.filter(g => g.status === 'coperto').length;
  const parziale = normalized.filter(g => g.status === 'parziale').length;
  const daCoprire = normalized.filter(g => g.status === 'da_coprire').length;
  const pct = total > 0 ? Math.round(((coperto + parziale * 0.5) / total) * 100) : 0;

  const barColor = pct >= 80 ? 'var(--brand-deep)' : pct >= 50 ? 'var(--app-warning)' : 'var(--app-danger)';

  return (
    <div className="ke-section ke-red" style={{ borderTopColor: barColor }}>
      <h3><span className="ke-icon">⚠</span> Lacune di partenza — Copertura {pct}%</h3>

      {/* Progress bar */}
      <div className="ke-gap-progress-bar">
        <div className="ke-gap-progress-fill" style={{ width: `${pct}%`, background: barColor }} />
      </div>
      <div className="ke-gap-progress-stats">
        <span className="ke-gap-stat ke-green">{coperto} coperte</span>
        <span className="ke-gap-stat ke-orange">{parziale} parziali</span>
        <span className="ke-gap-stat ke-red">{daCoprire} da coprire</span>
      </div>

      {/* Lista gap con stato */}
      <div className="ke-gap-items">
        {normalized.map((g, i) => (
          <div key={i} className={`ke-gap-item ke-gap-${g.status}`}>
            <div className="ke-gap-item-header">
              <span className={`ke-gap-icon ke-${g.status}`}>
                {g.status === 'coperto' ? '✓' : g.status === 'parziale' ? '◐' : '✗'}
              </span>
              <span className="ke-gap-text">{g.text}</span>
            </div>
            {g.covered_by && (
              <div className="ke-gap-covered-by">
                {g.status === 'coperto' ? 'Coperto da: ' : g.status === 'parziale' ? 'Parzialmente: ' : 'Necessario: '}
                {g.covered_by}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
