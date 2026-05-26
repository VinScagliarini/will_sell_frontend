import { Lightbulb } from 'lucide-react';
import { Card } from '../design-system/components/Card/Card.jsx';
import styles from './Rationale.module.css';

/**
 * Callout "Perché questa scelta" da inserire sotto l'heading di ogni
 * sezione/modulo del pannello. Usa Card DS variant="elevated".
 *
 * Regola di prodotto: ogni nuovo modulo del pannello DEVE essere
 * accompagnato da un Rationale che spiega il why dietro la scelta —
 * vedi memory feedback_rationale_per_module.md.
 */
export function Rationale({ children }) {
  return (
    <Card variant="elevated">
      <div className={styles.inner}>
        <div className={styles.icon} aria-hidden>
          <Lightbulb size={18} strokeWidth={1.7} />
        </div>
        <div>
          <span className={styles.label}>Perché questa scelta</span>
          <p className={styles.body}>{children}</p>
        </div>
      </div>
    </Card>
  );
}
