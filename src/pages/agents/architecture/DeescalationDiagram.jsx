import { HeartPulse, ArrowRight, Circle, AlertCircle, AlertTriangle, ShieldOff } from 'lucide-react';
import { AgentChip } from '../shared/AgentChip.jsx';
import { Glossary } from '../shared/Glossary.jsx';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import styles from './architecture.module.css';

const LEVELS = [
  {
    key: 'L0',
    label: 'L0 — normale',
    color: '#10b981',
    icon: Circle,
    action: 'Nessuna azione. Il Leader Coach mantiene il tono Challenger.',
  },
  {
    key: 'L1',
    label: 'L1 — frustrazione lieve',
    color: '#f59e0b',
    icon: AlertCircle,
    action: 'Il Leader Coach ammorbidisce il tono: niente modalità Challenger dura. Più ascolto, meno spinta.',
  },
  {
    key: 'L2',
    label: 'L2 — disagio',
    color: '#f97316',
    icon: AlertTriangle,
    action: "Il Leader Coach mette in pausa lo scenario, riconosce l'emozione del venditore, propone una pausa o un cambio di scenario.",
  },
  {
    key: 'L3',
    label: 'L3 — disagio serio',
    color: '#ef4444',
    icon: ShieldOff,
    action: "Stop immediato della sessione + passaggio all'HR. Lo Scorer riduce al minimo i dati conservati. Si registra un evento di audit welfare separato (senza la trascrizione). Mai segnalato al manager.",
  },
];

export function DeescalationDiagram({ mpByKey }) {
  const deesc = mpByKey['will_sell_deescalation_classifier'];

  return (
    <div className={styles.deescWrap}>
      <header className={styles.sequenceHeader}>
        <HeartPulse size={20} strokeWidth={1.6} />
        <div>
          <h3 className={styles.subHeading}>
            <Glossary term="de-escalation">De-escalation parallela</Glossary> — L0 → L3
          </h3>
          <p className={styles.subCaption}>
            Ad ogni messaggio del venditore durante la trattativa o nei momenti di confidenza col coach, un classificatore leggero ascolta il tono emotivo e abilita comportamenti diversi negli altri agenti.
          </p>
        </div>
      </header>

      <div className={styles.deescTrigger}>
        <span className={styles.deescTriggerLabel}>Trigger</span>
        <AgentChip agentKey="will_sell_deescalation_classifier" mpName={deesc?.name} />
        <span className={styles.deescTriggerNote}>agente veloce · in parallelo · meno di 200ms</span>
      </div>

      <ul className={styles.deescBranches}>
        {LEVELS.map(({ key, label, color, icon: Icon, action }) => (
          <li key={key}>
            <Card>
              <div className={styles.deescBranchInner} style={{ '--level-color': color }}>
                <div className={styles.deescBranchHead}>
                  <ArrowRight size={14} strokeWidth={2} />
                  <Icon size={18} strokeWidth={1.8} />
                  <span className={styles.deescBranchLabel}>{label}</span>
                </div>
                <p className={styles.deescBranchAction}>{action}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
