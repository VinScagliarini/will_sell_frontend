import { Info, TrendingUp, TrendingDown, AlertTriangle, Eye, CalendarClock, Wallet, Users } from 'lucide-react';
import styles from './manager-console.module.css';

const LEADERBOARD = [
  { name: 'Maria', phase: 'Discovery', score: 62, delta: +5, alert: 'watch' },
  { name: 'Luca', phase: 'Closing', score: 48, delta: -3, alert: 'intervene' },
  { name: 'Sara', phase: 'Approach', score: 71, delta: +2, alert: 'ok' },
  { name: 'Marco', phase: 'Objections', score: 55, delta: -1, alert: 'watch' },
];

const COACHING_PIPELINE = [
  { name: 'Marco', action: 'coaching_sync_on_objections', tone: 'priority' },
  { name: 'Anna', action: 'reassign_easier_scenario', tone: 'auto' },
  { name: 'Luca', action: 'pair_with_top_performer', tone: 'priority' },
];

const TALKING_POINTS = [
  'Discovery score migliorato (+5) su last 3 sessioni — consolidare con scenario "buyer indeciso"',
  'Closing rimane sotto soglia (62%) — sessione mirata su prezzo+termini',
  'Pattern detection forte: continuare a sfidare con buyer adversarial',
];

function ZoneBadge({ onClick, label }) {
  return (
    <button
      type="button"
      className={styles.zoneBadge}
      onClick={onClick}
      aria-label={`Apri annotazione: ${label}`}
    >
      <Info size={14} strokeWidth={2} />
    </button>
  );
}

export function DashboardMockup({ onZoneClick, activeZone }) {
  return (
    <div className={styles.dashboardFrame}>
      <header className={styles.frameTopbar}>
        <div className={styles.frameDot} style={{ background: '#ef4444' }} />
        <div className={styles.frameDot} style={{ background: '#f59e0b' }} />
        <div className={styles.frameDot} style={{ background: '#10b981' }} />
        <span className={styles.frameUrl}>willsell.app/manager/dashboard</span>
      </header>

      <div className={styles.frameBody}>
        {/* Zone 1 — Leaderboard */}
        <section className={activeZone === 'leaderboard' ? styles.zoneActive : styles.zone} data-zone="leaderboard">
          <div className={styles.zoneHeader}>
            <Users size={16} strokeWidth={1.8} />
            <h3>Leaderboard team</h3>
            <ZoneBadge onClick={() => onZoneClick('leaderboard')} label="Leaderboard team" />
          </div>
          <table className={styles.leaderTable}>
            <tbody>
              {LEADERBOARD.map((row) => (
                <tr key={row.name}>
                  <td className={styles.leaderName}>{row.name}</td>
                  <td className={styles.leaderPhase}>{row.phase}</td>
                  <td className={styles.leaderScore}>{row.score}</td>
                  <td className={styles.leaderDelta} data-tone={row.delta >= 0 ? 'up' : 'down'}>
                    {row.delta >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {row.delta >= 0 ? `+${row.delta}` : row.delta}
                  </td>
                  <td className={styles.leaderAlert} data-alert={row.alert}>
                    {row.alert === 'intervene' && <AlertTriangle size={12} />}
                    {row.alert === 'watch' && <Eye size={12} />}
                    {row.alert}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Zone 2 — Coaching pipeline */}
        <section className={activeZone === 'coaching' ? styles.zoneActive : styles.zone} data-zone="coaching">
          <div className={styles.zoneHeader}>
            <AlertTriangle size={16} strokeWidth={1.8} />
            <h3>Coaching pipeline</h3>
            <ZoneBadge onClick={() => onZoneClick('coaching')} label="Coaching pipeline" />
          </div>
          <ul className={styles.pipelineList}>
            {COACHING_PIPELINE.map((item) => (
              <li key={item.name} className={styles.pipelineItem} data-tone={item.tone}>
                <span className={styles.pipelineDot} />
                <strong>{item.name}:</strong>
                <code>{item.action}</code>
              </li>
            ))}
          </ul>
        </section>

        {/* Zone 3 — 1:1 prep widget */}
        <section className={activeZone === 'one_on_one' ? styles.zoneActive : styles.zone} data-zone="one_on_one">
          <div className={styles.zoneHeader}>
            <CalendarClock size={16} strokeWidth={1.8} />
            <h3>1:1 prep — Maria</h3>
            <ZoneBadge onClick={() => onZoneClick('one_on_one')} label="1:1 prep widget" />
          </div>
          <p className={styles.oneOnOneMeta}>Prossimo 1:1 · mar 16:00 · 30 min</p>
          <ul className={styles.talkingPoints}>
            {TALKING_POINTS.map((tp, i) => (
              <li key={i}>{tp}</li>
            ))}
          </ul>
        </section>

        {/* Zone 4 — ROI summary */}
        <section className={activeZone === 'roi' ? styles.zoneActive : styles.zone} data-zone="roi">
          <div className={styles.zoneHeader}>
            <Wallet size={16} strokeWidth={1.8} />
            <h3>ROI summary</h3>
            <ZoneBadge onClick={() => onZoneClick('roi')} label="ROI summary" />
          </div>
          <div className={styles.roiBigNumber}>+12%</div>
          <p className={styles.roiNarrative}>Pipeline velocity vs baseline pre-Will Sell.</p>
          <p className={styles.roiConfidence}>
            Confidence: <strong>medium</strong> · sample N=45 sessioni · mese corrente
          </p>
        </section>
      </div>
    </div>
  );
}
