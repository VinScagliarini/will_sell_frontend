import { GraduationCap, AlertCircle, BookOpen, Workflow } from 'lucide-react';
import { Card } from '../../design-system/components/Card/Card.jsx';
import { Rationale } from '../../components/Rationale.jsx';
import { ClosedLoopDiagram } from './architecture/ClosedLoopDiagram.jsx';
import styles from './architecture/architecture.module.css';

/**
 * Pagina "Will Sell impara" — flusso agentico closed-loop KB.
 * Tutto il sistema, non solo il coach, si aggiorna quando la knowledge base
 * mostra una lacuna durante l'uso reale.
 */
export default function WillSellImparaPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroIcon}><GraduationCap size={28} strokeWidth={1.6} /></div>
        <h1 className={styles.heroTitle}>Will Sell impara</h1>
        <p className={styles.heroLede}>
          Il sistema migliora nel tempo grazie a un ciclo chiuso che osserva i punti
          in cui la knowledge base non basta e aggiorna il metodo in modo controllato.
          Non è una funzione che vede il venditore: è un meccanismo dietro le quinte
          che riguarda tutto il sistema, dal coach agli agenti specialisti.
        </p>
      </header>

      <Rationale>
        Abbiamo costruito un ciclo di auto-aggiornamento perché nessun manuale, per
        quanto ben fatto, copre da subito tutti i casi reali: ogni cliente porta
        scenari, obiezioni e linguaggi che non avevamo previsto. Senza un meccanismo
        che riconosce queste lacune e le incorpora nel metodo, il sistema invecchia
        rapido e diventa rigido. Tenere l'aggiornamento sotto controllo umano —
        passa dal Custode del Metodo e dal Business Critic prima di entrare in
        produzione — protegge la qualità mentre il sistema cresce.
      </Rationale>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>Tre passi del ciclo</h2>
        <div className={styles.threeCol}>
          <Card>
            <header className={styles.memHead}>
              <div className={styles.memIcon} style={{ background: 'var(--ws-color-status-partial)' }}>
                <AlertCircle size={22} color="white" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className={styles.memTitle}>1 · Si accorge del gap</h3>
                <div className={styles.memSubtitle}>kb_gap_detected event</div>
              </div>
            </header>
            <p>
              Durante una sessione, il leader coach o il KB tool segnala che una
              risposta non è coperta dalla knowledge: domanda nuova, obiezione
              non vista prima, scenario fuori catalogo.
            </p>
          </Card>

          <Card>
            <header className={styles.memHead}>
              <div className={styles.memIcon} style={{ background: 'var(--ws-color-brand)' }}>
                <Workflow size={22} color="white" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className={styles.memTitle}>2 · Aggiorna il metodo</h3>
                <div className={styles.memSubtitle}>evoluzione-rag skill</div>
              </div>
            </header>
            <p>
              Lo skill <code>evoluzione-rag</code> orchestra una pipeline che
              normalizza il nuovo materiale, lo confronta col Custode del Metodo,
              lo passa al Business Critic, e produce un chunk pronto per la KB.
            </p>
          </Card>

          <Card>
            <header className={styles.memHead}>
              <div className={styles.memIcon} style={{ background: 'var(--ws-color-info)' }}>
                <BookOpen size={22} color="white" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className={styles.memTitle}>3 · Entra in produzione</h3>
                <div className={styles.memSubtitle}>KB v2 publish</div>
              </div>
            </header>
            <p>
              Il nuovo chunk viene indicizzato nella knowledge metodologica e
              da quel momento è disponibile a tutti gli agenti che leggono
              la Memoria Metodo. Il coach ha imparato.
            </p>
          </Card>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>Il ciclo in dettaglio</h2>
        <ClosedLoopDiagram />
      </section>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>Stato attuale</h2>
        <Card>
          <p>
            Il meccanismo è in fase <strong>partial</strong>: lo skill
            <code> evoluzione-rag</code> è scritto, il ciclo è testato su iterazioni
            controllate (iter-001 → iter-003), l'integrazione automatica
            event-driven non è ancora attiva. Vedi i carryover handoff per
            i prossimi passi (KB v2 closed loop, GDPR audit trail).
          </p>
        </Card>
      </section>
    </div>
  );
}
