import { useNavigate } from 'react-router-dom';
import HistoryAccordion from '../components/HistoryAccordion.jsx';
import Section from '../components/Section.jsx';
import { SEVERITY_CONFIG, AXIS_ICONS, AXIS_LABELS } from '../lib/calc.js';

export default function BusinessValidationPage({ data }) {
  const nav = useNavigate()
  const bv = data.business_validation

  if (!bv) {
    return (
      <div className="ke-dashboard-wrap">
        <div className="ke-back-btn" onClick={() => nav('/')}>← Torna alla dashboard</div>
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--app-text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>🔍</div>
          <h2 style={{ color: 'var(--app-text)', marginBottom: 8 }}>Nessuna validazione business eseguita</h2>
          <p style={{ fontSize: 13 }}>La FASE 7b (Business Leader Critic) non è ancora stata eseguita su questa knowledge base.</p>
        </div>
      </div>
    )
  }

  // Collect all critic gaps from features
  const criticGaps = []
  for (const f of data.features) {
    if (!f.gaps) continue
    for (const g of f.gaps) {
      if (g.critic_source) {
        criticGaps.push({ ...g, feature_id: f.id, feature_name: f.name })
      }
    }
  }

  // Split into open vs resolved
  const openGaps = criticGaps.filter(g => g.status === 'da_coprire')
  const resolvedGaps = criticGaps.filter(g => g.status !== 'da_coprire' && g.resolution)
  const partialGaps = criticGaps.filter(g => g.status === 'parziale' && !g.resolution)

  // Group open by axis
  const byAxis = {}
  for (const g of openGaps) {
    const ax = g.critic_axis || 'altro'
    if (!byAxis[ax]) byAxis[ax] = []
    byAxis[ax].push(g)
  }

  const severityCounts = { critico: 0, importante: 0, nice_to_have: 0 }
  for (const g of openGaps) {
    const s = g.critic_severity || 'nice_to_have'
    severityCounts[s] = (severityCounts[s] || 0) + 1
  }

  return (
    <div className="ke-dashboard-wrap">
      <div className="ke-back-btn" onClick={() => nav('/')}>← Torna alla dashboard</div>

      {/* HERO METRIC */}
      <div className="ke-bv-hero">
        <div className="ke-bv-hero-left">
          <h2 className="ke-bv-hero-title">Business Validation</h2>
          <p className="ke-bv-hero-subtitle">Analisi critica VP Sales Enterprise — {bv.last_session}</p>
        </div>
        <div className="ke-bv-hero-metrics">
          <div className="ke-bv-metric-ring">
            <div className="ke-bv-metric-before">{bv.pre_readiness}%</div>
            <div className="ke-bv-metric-arrow">→</div>
            <div className="ke-bv-metric-after">{bv.post_readiness}%</div>
          </div>
          <div className="ke-bv-metric-delta" style={{ color: 'var(--app-danger)' }}>
            {bv.delta}% dopo validazione business
          </div>
        </div>
      </div>

      {/* VERDICT BANNER */}
      <div className="ke-bv-verdict">
        <div className="ke-bv-verdict-label">Verdetto</div>
        <div className="ke-bv-verdict-text">{bv.summary_verdict}</div>
      </div>

      {/* SEVERITY OVERVIEW */}
      <div className="ke-bv-severity-row">
        {Object.entries(SEVERITY_CONFIG).map(([key, cfg]) => (
          <div key={key} className="ke-bv-severity-card" style={{ borderLeftColor: cfg.color }}>
            <div className="ke-bv-severity-num" style={{ color: cfg.color }}>{severityCounts[key] || 0}</div>
            <div className="ke-bv-severity-label">{cfg.label}</div>
          </div>
        ))}
        <div className="ke-bv-severity-card" style={{ borderLeftColor: 'var(--brand-deep)' }}>
          <div className="ke-bv-severity-num" style={{ color: 'var(--brand-deep)' }}>{resolvedGaps.length}</div>
          <div className="ke-bv-severity-label">RISOLTI</div>
        </div>
        <div className="ke-bv-severity-card" style={{ borderLeftColor: 'var(--app-text)' }}>
          <div className="ke-bv-severity-num" style={{ color: 'var(--app-text)' }}>{criticGaps.length}</div>
          <div className="ke-bv-severity-label">TOTALE</div>
        </div>
      </div>

      {/* MARKET INTELLIGENCE */}
      <Section title="Market Intelligence — Motivi di fallimento" icon="📊" color="red">
        <p className="ke-body-text" style={{ marginBottom: 12 }}>Ricerca competitiva sui motivi documentati di fallimento delle piattaforme di sales coaching nel mercato enterprise.</p>
        <div className="ke-bv-market-list">
          {bv.market_failures_analyzed.map((item, i) => (
            <div key={i} className="ke-bv-market-item">
              <span className="ke-bv-market-num">{i + 1}</span>
              <span className="ke-bv-market-text">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* CRITICAL FINDINGS PER ASSE */}
      <Section title="Findings critici per asse di analisi" icon="🎯" color="orange">
        {bv.critical_findings.map((cf, i) => {
          const axCfg = AXIS_LABELS[cf.axis] || cf.axis
          const icon = AXIS_ICONS[cf.axis] || '📌'
          const sev = SEVERITY_CONFIG[cf.severity] || SEVERITY_CONFIG.nice_to_have
          return (
            <div key={i} className="ke-bv-finding-card" style={{ background: sev.bg, borderLeftColor: sev.color }}>
              <div className="ke-bv-finding-header">
                <span className="ke-bv-finding-icon">{icon}</span>
                <span className="ke-bv-finding-axis">{axCfg}</span>
                <span className="ke-badge" style={{ background: sev.color, marginLeft: 'auto' }}>{sev.label}</span>
                <span className="ke-bv-finding-count">+{cf.gaps_generated} gap</span>
              </div>
              <div className="ke-bv-finding-text">{cf.finding}</div>
              {cf.suggested_actions && cf.suggested_actions.length > 0 && (
                <div className="ke-bv-finding-actions">
                  <span className="ke-bv-actions-label">Azioni suggerite:</span>
                  {cf.suggested_actions.map((a, j) => (
                    <span key={j} className="ke-bv-action-pill">{a}</span>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </Section>

      {/* GAP DETAIL PER ASSE */}
      <Section title="Gap generati dal Business Leader" icon="⚠" color="red">
        {Object.entries(byAxis).map(([axis, gaps]) => (
          <div key={axis} className="ke-bv-axis-group">
            <div className="ke-bv-axis-header">
              <span>{AXIS_ICONS[axis] || '📌'}</span>
              <span className="ke-bv-axis-name">{AXIS_LABELS[axis] || axis}</span>
              <span className="ke-bv-axis-count">{gaps.length} gap</span>
            </div>
            {gaps.map((g, j) => {
              const sev = SEVERITY_CONFIG[g.critic_severity] || SEVERITY_CONFIG.nice_to_have
              return (
                <div key={j} className="ke-bv-gap-item" style={{ borderLeftColor: sev.color }}>
                  <div className="ke-bv-gap-header">
                    <span className="ke-badge" style={{ background: sev.color, fontSize: 9 }}>{sev.label}</span>
                    <span className="ke-bv-gap-feature" onClick={() => nav(`/feature/${g.feature_id}`)}>{g.feature_id} {g.feature_name}</span>
                  </div>
                  <div className="ke-bv-gap-text">{g.text}</div>
                  {g.evidence_bar && (
                    <div className="ke-bv-gap-evidence" style={{ fontSize: 10, marginTop: 4, color: g.evidence_bar === 'insufficiente' ? 'var(--app-danger)' : 'var(--app-warning)' }}>
                      Evidenza: {g.evidence_bar}
                    </div>
                  )}
                  {g.suggested_action && (
                    <div className="ke-bv-gap-action">→ {g.suggested_action}</div>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </Section>

      {/* NEXT PRIORITIES */}
      <Section title="Priorità per la prossima iterazione" icon="🚀" color="purple">
        <div className="ke-bv-priorities">
          {bv.next_priorities.map((p, i) => (
            <div key={i} className="ke-bv-priority-item">
              <span className="ke-bv-priority-num">{i + 1}</span>
              <span className="ke-bv-priority-text">{p}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* VALIDATION HISTORY */}
      {bv.history && bv.history.length > 0 && (
        <Section title="Storico validazioni business" icon="📅" color="blue">
          <div className="ke-bv-history">
            {[...bv.history].reverse().map((h, i) => {
              // Map history type to critic_source for business_leader entries
              const criticSourceMatch = h.type.match(/^business_leader_critic_v(\d+)$/)
              const criticSource = criticSourceMatch ? `business_leader_v${criticSourceMatch[1]}` : null

              // For integration entries, show all gaps resolved in that iter
              const isIntegration = h.type.startsWith('integration_')
              const sessionGaps = criticSource
                ? criticGaps.filter(g => g.critic_source === criticSource)
                : isIntegration
                  ? criticGaps.filter(g => g.resolution && g.resolution.resolved_iter === h.iter)
                  : []

              // Skip entries with no gaps AND no meaningful delta (e.g. gap_auditor with 0 changes)
              if (sessionGaps.length === 0 && h.gaps_added === 0 && h.delta === 0 && !h.gaps_resolved) return null

              const hasGaps = sessionGaps.length > 0
              return <HistoryAccordion key={i} entry={h} sessionGaps={sessionGaps} hasGaps={hasGaps} nav={nav} />
            })}
          </div>
        </Section>
      )}
    </div>
  )
}
