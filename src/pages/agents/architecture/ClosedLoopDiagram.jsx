import { ArrowDown, RefreshCw, MessagesSquare, AlertOctagon, Sparkles, BookOpenCheck } from 'lucide-react';
import { Glossary } from '../shared/Glossary.jsx';
import styles from './architecture.module.css';

const STEPS = [
  {
    icon: MessagesSquare,
    title: 'Sessione roleplay in corso',
    body: "Il venditore chiede aiuto sull'offerta durante un roleplay e il Leader Coach interroga il KB Tool per recuperare materiale.",
  },
  {
    icon: AlertOctagon,
    title: 'Affidabilità bassa sui risultati di ricerca',
    body: 'Il KB Tool non trova materiale rilevante nei primi risultati: il manuale ha un buco su quella situazione.',
  },
  {
    icon: Sparkles,
    title: 'Segnala una lacuna di knowledge',
    body: "Genera un evento strutturato (kb_gap_detected) con la domanda fatta, la fase del Selling Circle, il motivo per cui non ha trovato nulla e un estratto della conversazione.",
  },
  {
    icon: RefreshCw,
    title: 'evoluzione-rag (skill esterna)',
    body: 'Una skill gemella che, a blocchi periodici, analizza le lacune accumulate e propone nuovi contenuti da aggiungere alla knowledge base.',
  },
  {
    icon: BookOpenCheck,
    title: 'KB v2 aggiornata',
    body: 'Pubblicata la versione successiva con il nuovo capitolo. Will Sell continua con la knowledge base potenziata.',
  },
];

export function ClosedLoopDiagram() {
  return (
    <div className={styles.closedLoopWrap}>
      <header className={styles.sequenceHeader}>
        <RefreshCw size={20} strokeWidth={1.6} />
        <div>
          <h3 className={styles.subHeading}>
            <Glossary term="closed-loop">Closed loop</Glossary> kb_gap_detected → evoluzione-rag → KB v2
          </h3>
          <p className={styles.subCaption}>
            Quando il manuale non ha la risposta, il sistema segna "qui manca un capitolo". Una skill esterna lo aggiunge alla versione successiva. È così che la KB cresce nel tempo.
          </p>
        </div>
      </header>

      <ol className={styles.loopStack}>
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <li key={i} className={styles.loopStep}>
            <div className={styles.loopNode}>
              <div className={styles.loopIcon}>
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <div className={styles.loopBody}>
                <h5 className={styles.loopTitle}>{title}</h5>
                <p className={styles.loopText}>{body}</p>
              </div>
            </div>
            {i < STEPS.length - 1 && (
              <span className={styles.loopArrow}>
                <ArrowDown size={18} strokeWidth={2} />
              </span>
            )}
          </li>
        ))}
      </ol>

      <p className={styles.loopCrossLink}>
        Cross-link: questo loop è dipendenza del task <strong>"Ottimizzazione KB con nuova UX"</strong> del piano principale. Quando il team lavora sull'ottimizzazione KB, qui c'è il punto di aggancio.
      </p>
    </div>
  );
}
