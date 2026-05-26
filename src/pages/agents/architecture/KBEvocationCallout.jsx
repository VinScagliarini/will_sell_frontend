import { Library, Lock, AlertTriangle } from 'lucide-react';
import { AgentChip } from '../shared/AgentChip.jsx';
import styles from './architecture.module.css';

/* Pagina didattica: quando il sistema legge dalla knowledge base.
   Riformulato senza gergo tecnico (no BSIP, F00 boost, CONFESSIONALE state, workspace_id, chunks). */

const TRIGGERS = [
  {
    when: 'Prima ancora che il venditore arrivi',
    detail: 'creiamo in anticipo una libreria di scenari per la sua azienda',
    who: 'will_sell_scenario_generator',
    whoNote: 'in batch, offline',
    source: 'manuale cliente',
    sourceTone: 'client',
    freq: '1 volta per ogni scenario in libreria',
  },
  {
    when: 'Il venditore apre una sessione',
    detail: 'prepariamo il brief con il contesto cliente di oggi',
    who: 'will_sell_scenario_generator',
    whoNote: 'una sola lettura',
    source: 'manuale cliente',
    sourceTone: 'client',
    freq: '1 volta per sessione',
  },
  {
    when: 'Il venditore chiede aiuto durante il roleplay',
    detail: '"come dovrei rispondere a questa obiezione?"',
    who: 'will_sell_leader_coach',
    whoNote: 'su richiesta',
    source: 'metodo Will Sell',
    sourceTone: 'method',
    freq: '0–3 volte per sessione',
  },
  {
    when: 'Sessione del confessionale dopo l\'allenamento',
    detail: 'il venditore vuole capire cosa è andato bene e cosa no',
    who: 'will_sell_leader_coach',
    whoNote: 'su richiesta',
    source: 'metodo + manuale cliente',
    sourceTone: 'method',
    freq: 'dipende dalla conversazione',
  },
  {
    when: 'Il manager assegna uno scenario personalizzato',
    detail: 'al venditore al posto degli scenari standard',
    who: 'will_sell_scenario_generator',
    whoNote: 'una generazione',
    source: 'manuale cliente',
    sourceTone: 'client',
    freq: '1 volta per assegnazione',
  },
];

const ISOLATION_RULES = [
  {
    title: 'Ogni cliente vede solo il suo',
    body: 'Quando leggiamo il manuale del cliente, restituiamo solo le informazioni dell\'azienda a cui appartiene quel venditore. Mai informazioni di altri clienti.',
  },
  {
    title: 'Se manca l\'identità del cliente, blocchiamo tutto',
    body: 'Se per qualche motivo la richiesta arriva senza un\'identità cliente valida, il sistema non risponde e segnala l\'errore. Meglio nessuna risposta che una risposta sbagliata.',
  },
  {
    title: 'Il metodo è separato dal manuale del cliente',
    body: 'Quando il sistema cita il metodo Will Sell, attinge solo dal nostro IP metodologico. Le informazioni del cliente non finiscono mai mescolate con il metodo.',
  },
  {
    title: 'Ogni risposta dichiara la sua fonte',
    body: 'Ogni informazione che il sistema produce porta con sé l\'indicazione di dove l\'ha presa: dal metodo, dal manuale del cliente, o da entrambi. Tracciabilità completa.',
  },
  {
    title: 'Mai mescolare manuali di clienti diversi',
    body: 'Il sistema non può combinare informazioni di due aziende clienti nella stessa risposta. Ogni risposta vive dentro un solo perimetro cliente.',
  },
];

export function KBEvocationCallout({ mpByKey }) {
  return (
    <div className={styles.kbCallout}>
      <header className={styles.sequenceHeader}>
        <Library size={20} strokeWidth={1.6} />
        <div>
          <h3 className={styles.subHeading}>
            Quando il sistema legge dalla knowledge base
          </h3>
          <p className={styles.subCaption}>
            La knowledge base — cioè il manuale del cliente più il metodo Will Sell — non viene letta a ogni risposta. Leggerla ogni volta costerebbe tempo, denaro e aumenterebbe il rischio di errori. Il sistema decide caso per caso quando ha davvero bisogno di andare a guardare.
          </p>
        </div>
      </header>

      <div className={styles.kbTable}>
        <div className={styles.kbTableHead}>
          <span>Quando succede</span>
          <span>Chi legge</span>
          <span>Da dove legge</span>
          <span>Quanto spesso</span>
        </div>
        {TRIGGERS.map((t, i) => {
          const mp = mpByKey[t.who];
          return (
            <div key={i} className={styles.kbTableRow}>
              <span className={styles.kbWhen}>
                <strong>{t.when}</strong>
                <em className={styles.kbWhenDetail}>{t.detail}</em>
              </span>
              <span className={styles.kbWho}>
                <AgentChip agentKey={t.who} mpName={mp?.name} size="sm" showTypology={false} />
                <em>{t.whoNote}</em>
              </span>
              <span className={styles.kbMode} data-tone={t.sourceTone}>{t.source}</span>
              <span className={styles.kbFreq}>{t.freq}</span>
            </div>
          );
        })}
      </div>

      <div className={styles.kbGoldenRule}>
        <AlertTriangle size={16} strokeWidth={1.8} />
        <p>
          <strong>Regola d'oro:</strong> il sistema non va MAI a leggere la knowledge base in automatico a ogni turno. La consulta solo quando serve davvero. Questo tiene bassi i costi, veloce l'esperienza, e protegge le informazioni del cliente.
        </p>
      </div>

      <div className={styles.kbIsolation}>
        <header className={styles.kbIsolationHead}>
          <Lock size={16} strokeWidth={1.8} />
          <h4>Come proteggiamo le informazioni di ogni cliente</h4>
        </header>
        <ul className={styles.kbIsolationList}>
          {ISOLATION_RULES.map((r) => (
            <li key={r.title}>
              <strong>{r.title}.</strong> {r.body}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
