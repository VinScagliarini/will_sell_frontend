import { useNavigate } from 'react-router-dom';
import { calcGapPct, normFit, fitColor } from '../lib/calc.js';

export default function ProgressPage({ data }) {
  const nav = useNavigate();

  const allGaps = data.features.map(f => ({ ...f, gap: calcGapPct(f.gaps) }));
  const withGaps = allGaps.filter(f => f.gap.hasData);
  const globalCoperto = withGaps.reduce((a, f) => a + f.gap.coperto, 0);
  const globalParziale = withGaps.reduce((a, f) => a + f.gap.parziale, 0);
  const globalDaCoprire = withGaps.reduce((a, f) => a + f.gap.daCoprire, 0);
  const globalTotal = withGaps.reduce((a, f) => a + f.gap.total, 0);
  const globalPct = globalTotal > 0 ? Math.round(((globalCoperto + globalParziale * 0.5) / globalTotal) * 100) : 0;
  const globalBarColor = globalPct >= 80 ? 'var(--brand-deep)' : globalPct >= 50 ? 'var(--app-warning)' : 'var(--app-danger)';

  return (
    <div className="ke-dashboard-wrap">
      <div className="ke-back-btn" onClick={() => nav('/')}>← Torna alla dashboard</div>

      {/* OVERVIEW GLOBALE */}
      <div className="ke-progress-global">
        <h2>Avanzamento Knowledge Base</h2>
        <div className="ke-progress-global-pct" style={{ color: globalBarColor }}>{globalPct}%</div>
        <div className="ke-gap-progress-bar" style={{ height: 12 }}>
          <div className="ke-gap-progress-fill" style={{ width: `${globalPct}%`, background: globalBarColor }} />
        </div>
        <div className="ke-progress-global-stats">
          <div className="ke-pgs-item ke-green"><span className="ke-pgs-num">{globalCoperto}</span> lacune coperte</div>
          <div className="ke-pgs-item ke-orange"><span className="ke-pgs-num">{globalParziale}</span> parziali</div>
          <div className="ke-pgs-item ke-red"><span className="ke-pgs-num">{globalDaCoprire}</span> da coprire</div>
          <div className="ke-pgs-item ke-dark"><span className="ke-pgs-num">{globalTotal}</span> totali su {data.features.length} feature</div>
        </div>
      </div>

      {/* TABELLA FEATURE */}
      <div className="ke-progress-table">
        {allGaps.map(f => {
          const g = f.gap;
          const pct = g.hasData ? g.pct : null;
          const barColor = pct === null ? '#ddd' : pct >= 80 ? 'var(--brand-deep)' : pct >= 50 ? 'var(--app-warning)' : 'var(--app-danger)';

          return (
            <div key={f.id} className="ke-progress-row" onClick={() => nav(`/feature/${f.id}`)}>
              <div className="ke-progress-row-left">
                <div className="ke-progress-row-id">{f.id}</div>
                <div className="ke-progress-row-info">
                  <div className="ke-progress-row-name">{f.name}</div>
                  <div className="ke-progress-row-meta">
                    {f.file_count} file · {(f.total_chars / 1000).toFixed(0)}K chars
                    {f.iterations && f.iterations.length > 0 && <span> · {f.iterations.length} iter</span>}
                    {(!f.iterations || f.iterations.length === 0) && <span className="ke-progress-row-warn"> · iter mancanti</span>}
                  </div>
                </div>
              </div>
              <div className="ke-progress-row-right">
                <div className="ke-progress-row-badges">
                  <span className={`ke-badge ke-${fitColor(f.fit_start)}`}>{normFit(f.fit_start)}</span>
                  <span style={{ opacity: 0.4, fontSize: 10 }}>→</span>
                  <span className={`ke-badge ke-${fitColor(f.fit_end)}`}>{normFit(f.fit_end)}</span>
                </div>
                <div className="ke-progress-row-bar-wrap">
                  <div className="ke-progress-row-bar">
                    <div className="ke-progress-row-bar-fill" style={{ width: `${pct ?? 0}%`, background: barColor }} />
                  </div>
                  <span className="ke-progress-row-pct" style={{ color: barColor }}>
                    {pct !== null ? `${pct}%` : '—'}
                  </span>
                </div>
                {g.hasData && (
                  <div className="ke-progress-row-counts">
                    <span className="ke-gap-stat ke-green">{g.coperto}✓</span>
                    <span className="ke-gap-stat ke-orange">{g.parziale}◐</span>
                    <span className="ke-gap-stat ke-red">{g.daCoprire}✗</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
