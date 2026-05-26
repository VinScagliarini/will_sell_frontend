import { X } from 'lucide-react';
import { AgentChip } from '../shared/AgentChip.jsx';
import styles from './manager-console.module.css';

export const ANNOTATIONS = {
  leaderboard: {
    title: 'Leaderboard team — chi produce questi dati',
    intro: "La tabella è un rollup settimanale, non un dato in tempo reale. Due agenti producono i numeri che vedi, in due tempi diversi.",
    sequence: [
      { agentKey: 'will_sell_scorer', body: 'gira offline post-sessione per ogni seller, produce un JSON con 6 dimensioni Selling Circle + brand alignment + business signals.' },
      { agentKey: 'will_sell_team_aggregator', body: 'batch settimanale: consolida N JSON Scorer in team_leaderboard ordinato per dimensione debole. Include trend e alert flag (watch / intervene).' },
      { agentKey: null, body: 'UI renderizza tabella ordinabile + colori per delta e alert.' },
    ],
    relatedAgents: ['will_sell_scorer', 'will_sell_team_aggregator'],
  },
  coaching: {
    title: 'Coaching pipeline — come nascono le azioni suggerite',
    intro: "Le azioni che vedi non sono regole hard-coded: sono raccomandazioni prodotte dal Team Aggregator analizzando i pattern dei seller nel team.",
    sequence: [
      { agentKey: 'will_sell_scorer', body: 'storage: N JSON score per ogni seller del team.' },
      { agentKey: 'will_sell_team_aggregator', body: 'batch settimanale: applica regole auto_triggered_fallbacks (es. punteggio sotto soglia ripetuto → reassign_easier_scenario; pattern detection alto → pair_with_top_performer).' },
      { agentKey: null, body: 'Manager vede le suggested_actions come pipeline operativa.' },
    ],
    relatedAgents: ['will_sell_team_aggregator', 'will_sell_scorer'],
  },
  one_on_one: {
    title: '1:1 prep — talking points companion',
    intro: "Il widget aggrega gli ultimi N manager_talking_points generati dal Coach Feedback. Il manager riceve un brief già contestualizzato.",
    sequence: [
      { agentKey: 'will_sell_coach_feedback', body: 'storage: per ogni sessione del seller produce un companion manager_talking_points distinto dal debrief consegnato al seller.' },
      { agentKey: 'will_sell_team_aggregator', body: 'storage: recommended_action + suggested_resource per il prossimo 1:1.' },
      { agentKey: null, body: 'UI aggrega gli ultimi N talking_points + trend + scenario suggerito.' },
    ],
    relatedAgents: ['will_sell_coach_feedback', 'will_sell_team_aggregator'],
  },
  roi: {
    title: 'ROI summary — confidence onesta',
    intro: "Il numero che vedi è calcolato in batch mensile. La confidence non è mai 'alta' su sample piccoli: il ROI Estimator dichiara apertamente l'incertezza.",
    sequence: [
      { agentKey: 'will_sell_team_aggregator', body: 'storage: cohort aggregates (sessioni totali, baseline, evoluzione).' },
      { agentKey: 'will_sell_roi_estimator', body: 'batch mensile / QBR: aggrega team_aggregated_data + tenant_context. Produce summary_metrics + narrative + confidence honest (low / medium / high in base al sample size).' },
      { agentKey: null, body: 'UI mostra big number + confidence label + sample size.' },
    ],
    relatedAgents: ['will_sell_roi_estimator', 'will_sell_team_aggregator'],
  },
};

export function AnnotationPanel({ zoneKey, mpByKey, onClose }) {
  const annotation = ANNOTATIONS[zoneKey];
  if (!annotation) return null;

  return (
    <>
      <button
        type="button"
        className={styles.panelBackdrop}
        aria-label="Chiudi annotazione"
        onClick={onClose}
      />
      <aside className={styles.annotationPanel} role="dialog" aria-label={annotation.title}>
        <header className={styles.panelHeader}>
          <h3 className={styles.panelTitle}>{annotation.title}</h3>
          <button
            type="button"
            className={styles.panelClose}
            onClick={onClose}
            aria-label="Chiudi"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </header>

        <p className={styles.panelIntro}>{annotation.intro}</p>

        <section className={styles.panelSection}>
          <h4 className={styles.panelSectionTitle}>Sequenza che produce questi dati</h4>
          <ol className={styles.panelSequence}>
            {annotation.sequence.map((s, i) => {
              const meta = s.agentKey ? mpByKey[s.agentKey] : null;
              return (
                <li key={i} className={styles.panelSequenceItem}>
                  <span className={styles.panelSequenceNumber}>{i + 1}</span>
                  <div>
                    {s.agentKey && (
                      <div className={styles.panelSequenceChip}>
                        <AgentChip agentKey={s.agentKey} mpName={meta?.name} size="sm" />
                      </div>
                    )}
                    <p>{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section className={styles.panelSection}>
          <h4 className={styles.panelSectionTitle}>Agenti coinvolti</h4>
          <div className={styles.panelChipList}>
            {annotation.relatedAgents.map((agentKey) => (
              <AgentChip key={agentKey} agentKey={agentKey} mpName={mpByKey[agentKey]?.name} />
            ))}
          </div>
        </section>
      </aside>
    </>
  );
}
