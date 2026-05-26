import { X, Library, ShieldOff } from 'lucide-react';
import { AgentChip } from '../shared/AgentChip.jsx';
import { Glossary } from '../shared/Glossary.jsx';
import { AGENT_META } from '../agent-metadata.js';
import styles from './flow.module.css';

const SPECIAL_LABELS = {
  _user_: 'Utente',
  _ui_: 'UI (no LLM)',
  _orchestrator_: 'Orchestrator (codice)',
};

/* Side panel "Under the hood" — slide-in da destra.
   Mostra cosa fa il sistema dietro la schermata utente:
   narrative, agenti coinvolti, sequenza del dialogo, KB usage.
   Pattern coerente con Manager Console AnnotationPanel.
*/

export function SystemPanel({ step, idx, laneColor, navigateTo, onClose }) {
  if (!step) return null;

  return (
    <>
      <button
        type="button"
        className={styles.panelBackdrop}
        aria-label="Chiudi pannello sistema"
        onClick={onClose}
      />
      <aside
        className={styles.systemPanel}
        style={{ '--lane-color': laneColor }}
        role="dialog"
        aria-label={`Sistema · ${step.title}`}
      >
        <header className={styles.systemPanelHeader}>
          <div className={styles.systemPanelHeadLeft}>
            <span className={styles.systemPanelNumber}>{idx}</span>
            <div>
              <span className={styles.systemPanelEyebrow}>Under the hood</span>
              <h3 className={styles.systemPanelTitle}>{step.title}</h3>
              <p className={styles.systemPanelScreen}>{step.screen}</p>
            </div>
          </div>
          <button
            type="button"
            className={styles.systemPanelClose}
            onClick={onClose}
            aria-label="Chiudi"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </header>

        <p className={styles.systemPanelWhat}>{step.whatHappens}</p>

        {step.agents.length > 0 && (
          <section className={styles.systemPanelSection}>
            <span className={styles.systemPanelSectionLabel}>Agenti coinvolti</span>
            <div className={styles.systemPanelChips}>
              {step.agents.map((agentKey) => {
                const mp = navigateTo(agentKey);
                return <AgentChip key={agentKey} agentKey={agentKey} mpName={mp?.name} />;
              })}
            </div>
          </section>
        )}

        <section className={styles.systemPanelSection}>
          <span className={styles.systemPanelSectionLabel}>Sequenza del dialogo</span>
          <ol className={styles.systemPanelSequence}>
            {step.sequence.map((s, i) => {
              const meta = AGENT_META[s.agent];
              const label = meta ? meta.label : (SPECIAL_LABELS[s.agent] || s.agent);
              return (
                <li key={i} className={styles.systemPanelSeqItem}>
                  <span className={styles.systemPanelSeqNumber}>{i + 1}</span>
                  <div className={styles.systemPanelSeqBody}>
                    <div className={styles.systemPanelSeqHead}>
                      <span className={styles.seqDot} style={{ background: meta?.color || 'var(--ws-color-text-muted)' }} />
                      <span className={styles.seqAgent}>{label}</span>
                    </div>
                    <p className={styles.systemPanelSeqAction}>{s.action}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <div className={step.kbUsage.invoked ? styles.kbInvoked : styles.kbSkipped}>
          {step.kbUsage.invoked ? <Library size={14} strokeWidth={1.8} /> : <ShieldOff size={14} strokeWidth={1.8} />}
          <span>
            <strong><Glossary term="kb">KB</Glossary>: </strong>
            {step.kbUsage.invoked
              ? `evocata ${step.kbUsage.when} (mode: ${step.kbUsage.mode})`
              : `non evocata in questo step (${step.kbUsage.when})`}
          </span>
        </div>
      </aside>
    </>
  );
}
