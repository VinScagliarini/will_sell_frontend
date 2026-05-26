import { useState } from 'react';
import { SEVERITY_CONFIG, AXIS_LABELS } from '../lib/calc.js';

export default function HistoryAccordion({ entry: h, sessionGaps, hasGaps, nav }) {
  const [open, setOpen] = useState(false);
  const resolvedCount = sessionGaps.filter(g => g.status !== 'da_coprire').length;
  const openCount = sessionGaps.filter(g => g.status === 'da_coprire').length;
  const typeLabel = h.type === 'gap_auditor_standalone' ? 'Gap Auditor'
    : h.type.startsWith('integration_') ? 'Integrazione contenuti'
    : h.type.replace('business_leader_critic_', 'Business Critic ');

  return (
    <div className={`ke-bv-history-item ${hasGaps ? 'ke-bv-history-clickable' : ''}`}>
      <div className="ke-bv-history-summary" onClick={() => hasGaps && setOpen(!open)}>
        <div className="ke-bv-history-left">
          <div className="ke-bv-history-date">{h.date}</div>
          <div className="ke-bv-history-detail">
            <strong>{typeLabel}</strong> — Iter {h.iter}: {h.pre}% → {h.post}% ({h.delta > 0 ? '+' : ''}{h.delta}%)
            {h.gaps_added > 0 && <> — {h.gaps_added} gap aggiunti</>}
            {hasGaps && <span className="ke-bv-history-resolution-badge" style={{ marginLeft: 8 }}>
              {resolvedCount > 0 && <span style={{ color: 'var(--brand-deep)' }}>{resolvedCount} risolti</span>}
              {resolvedCount > 0 && openCount > 0 && ' · '}
              {openCount > 0 && <span style={{ color: 'var(--app-danger)' }}>{openCount} aperti</span>}
            </span>}
          </div>
        </div>
        <div className="ke-bv-history-right">
          <div className="ke-bv-history-bar">
            <div className="ke-bv-history-bar-fill" style={{ width: `${h.post}%` }} />
          </div>
          {hasGaps && <span className={`ke-bv-history-chevron ${open ? 'ke-bv-history-chevron-open' : ''}`}>▸</span>}
        </div>
      </div>
      {open && hasGaps && (
        <div className="ke-bv-history-gaps">
          {sessionGaps.map((g, j) => {
            const sev = SEVERITY_CONFIG[g.critic_severity] || SEVERITY_CONFIG.nice_to_have;
            const isResolved = g.status !== 'da_coprire';
            const res = g.resolution || {};
            return (
              <div key={j} className={`ke-bv-history-gap-item ${isResolved ? 'ke-bv-history-gap-resolved' : 'ke-bv-history-gap-open'}`}>
                <div className="ke-bv-history-gap-header">
                  <span className="ke-bv-history-gap-status" style={{ color: isResolved ? 'var(--brand-deep)' : 'var(--app-danger)' }}>
                    {isResolved ? '✓' : '○'}
                  </span>
                  <span className="ke-badge" style={{ background: sev.color, fontSize: 9 }}>{sev.label}</span>
                  <span className="ke-bv-gap-feature" onClick={() => nav(`/feature/${g.feature_id}`)}>{g.feature_id}</span>
                  <span className="ke-bv-history-gap-axis">{AXIS_LABELS[g.critic_axis] || g.critic_axis}</span>
                </div>
                <div className="ke-bv-history-gap-text">{g.text}</div>
                {g.evidence_bar && (
                  <div style={{ fontSize: 10, marginTop: 2, color: g.evidence_bar === 'insufficiente' ? 'var(--app-danger)' : 'var(--app-warning)' }}>
                    Evidenza: {g.evidence_bar}
                  </div>
                )}
                {isResolved && (
                  <div className="ke-bv-history-gap-resolution">
                    <div className="ke-bv-history-gap-arrow">da_coprire → <strong>{g.status}</strong></div>
                    {res.resolved_by && <div className="ke-bv-history-gap-by">📄 {res.resolved_by}</div>}
                    {!res.resolved_by && g.covered_by && <div className="ke-bv-history-gap-by">📄 {g.covered_by}</div>}
                    {res.resolved_at && <div className="ke-bv-history-gap-date">Risolto il {res.resolved_at} (iter {res.resolved_iter}){res.days_open != null && ` — ${res.days_open}g dalla segnalazione`}</div>}
                  </div>
                )}
                {!isResolved && g.suggested_action && (
                  <div className="ke-bv-history-gap-suggestion">💡 {g.suggested_action}</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
