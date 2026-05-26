import { Database, BookOpen, Building2, LineChart, Pencil, Eye } from 'lucide-react';
import { AgentChip } from '../shared/AgentChip.jsx';
import { Glossary } from '../shared/Glossary.jsx';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import styles from './architecture.module.css';

/* Le tre memorie del sistema Will Sell.
   Il sistema agentico orchestra l'accesso a tre fonti distinte di conoscenza/stato.
   Ogni memoria ha: cosa contiene, chi scrive, chi legge, modalità. */

const MEMORIES = [
  {
    key: 'progress',
    label: 'Memoria progressi',
    sublabel: 'snapshot dei progressi + storico dei punteggi',
    color: '#10b981',
    icon: LineChart,
    contains: [
      "Punteggi del Selling Circle delle ultime sessioni (6 dimensioni)",
      "Andamento della coerenza col brand del cliente",
      "Capacità di riconoscere le tattiche del buyer (punteggio)",
      "Velocità di apprendimento",
      "Conteggio segnalazioni welfare aggregato (anonimo)",
    ],
    writers: [
      { agentKey: 'will_sell_scorer', mode: 'dopo la sessione: una volta per sessione' },
      { agentKey: 'will_sell_coach_feedback', mode: 'dopo la sessione: spunti di feedback al coach' },
      { agentKey: 'will_sell_team_aggregator', mode: 'una volta a settimana: aggregato del team' },
    ],
    readers: [
      { agentKey: 'will_sell_leader_coach', mode: 'in brief iniziale e debrief finale per personalizzare il tono' },
      { agentKey: 'will_sell_scenario_generator', mode: "calibra difficoltà in base all'esperienza del venditore" },
      { agentKey: 'will_sell_roi_estimator', mode: 'una volta al mese, aggregato per gruppo di clienti' },
    ],
  },
  {
    key: 'brand',
    label: 'Memoria brand + offerta',
    sublabel: 'Knowledge Base del cliente — isolata per ogni cliente',
    color: '#ec4899',
    icon: Building2,
    contains: [
      "Identità di vendita e posizionamento del brand (BSIP)",
      "Catalogo offerta + listino + posizionamento rispetto ai concorrenti",
      "Cosa NON dire (Don't) + sfide commerciali tipiche",
      "Profili cliente tipici + tono di voce",
      "Materiali a corredo (casi di successo, certificazioni, claim di vendita)",
    ],
    writers: [
      { agentKey: null, label: 'Admin (interfaccia)', mode: 'wizard di onboarding (passi A1-A7) + caricamento file di knowledge' },
    ],
    readers: [
      { agentKey: 'will_sell_kb_tool', mode: 'modalità cliente: consultazione isolata per ogni cliente' },
      { agentKey: 'will_sell_scenario_generator', mode: 'genera scenari coerenti col brand del cliente' },
      { agentKey: 'will_sell_leader_coach', mode: 'consulta offerta su richiesta tramite il KB Tool' },
      { agentKey: 'will_sell_compliance_validator', mode: "verifica i Don't del brand + sconto massimo consentito" },
    ],
  },
  {
    key: 'method',
    label: 'Memoria metodo',
    sublabel: 'Knowledge Base del metodo — Selling Circle Will Sell',
    color: '#6366f1',
    icon: BookOpen,
    contains: [
      "Costituzione del metodo (F00, sempre prioritaria nei risultati di ricerca)",
      "Le 5 fasi del Selling Circle (Approach / Discovery / Presentation / Objections / Closing)",
      "Riconoscimento tattiche del buyer + risposte tipiche del venditore",
      "Principi pedagogici (modalità Mentor/Challenger, de-escalation, livelli di suggerimento)",
      "Standard di valutazione (rubrica a 6 dimensioni)",
    ],
    writers: [
      { agentKey: null, label: 'evoluzione-rag', mode: 'ciclo chiuso: rileva gap di knowledge → produce versione aggiornata' },
    ],
    readers: [
      { agentKey: 'will_sell_kb_tool', mode: 'modalità metodo (priorità ai contenuti F00)' },
      { agentKey: 'will_sell_leader_coach', mode: 'su richiesta durante la sessione, quando il venditore chiede aiuto o nei momenti di confidenza' },
      { agentKey: 'will_sell_circle_APPROACH', mode: '5 specialisti: suggerimento mirato per fase' },
      { agentKey: 'will_sell_scorer', mode: 'rubrica di valutazione' },
    ],
  },
];

function ActorChip({ agentKey, label, mode, mpByKey }) {
  if (agentKey === null) {
    return (
      <div className={styles.memActorRow}>
        <span className={styles.memActorExternal}>{label}</span>
        <span className={styles.memActorMode}>{mode}</span>
      </div>
    );
  }
  const mp = mpByKey[agentKey];
  return (
    <div className={styles.memActorRow}>
      <AgentChip agentKey={agentKey} mpName={mp?.name} size="sm" showTypology={false} />
      <span className={styles.memActorMode}>{mode}</span>
    </div>
  );
}

export function ThreeMemoriesDiagram({ mpByKey }) {
  return (
    <div className={styles.memoriesWrap}>
      <header className={styles.sequenceHeader}>
        <Database size={20} strokeWidth={1.6} />
        <div>
          <h3 className={styles.subHeading}>Le tre memorie del sistema</h3>
          <p className={styles.subCaption}>
            Il sistema agentico orchestra l'accesso a <strong>tre fonti di conoscenza/stato</strong> distinte: i progressi dell'utente (cosa sa e come sta progredendo), il brand e l'offerta del cliente (cosa vendere e come), il metodo di vendita Will Sell (lo standard pedagogico). Ogni agente <Glossary term="kb">scrive o legge</Glossary> solo le memorie che gli competono.
          </p>
        </div>
      </header>

      <div className={styles.memoriesGrid}>
        {MEMORIES.map((mem) => {
          const Icon = mem.icon;
          return (
            <Card key={mem.key}>
              <div className={styles.memCardInner} style={{ '--mem-color': mem.color }}>
                <header className={styles.memHead}>
                  <div className={styles.memIcon} style={{ background: mem.color }}><Icon size={22} strokeWidth={1.6} color="white" /></div>
                <div>
                  <h4 className={styles.memTitle}>{mem.label}</h4>
                  <div className={styles.memSubtitle}>{mem.sublabel}</div>
                </div>
              </header>

              <div className={styles.memSection}>
                <span className={styles.memSectionLabel}>Contiene</span>
                <ul className={styles.memContains}>
                  {mem.contains.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.memSection}>
                <span className={styles.memSectionLabel}><Pencil size={11} strokeWidth={2} /> Scrive</span>
                <div className={styles.memActorList}>
                  {mem.writers.map((w, i) => (
                    <ActorChip key={i} {...w} mpByKey={mpByKey} />
                  ))}
                </div>
              </div>

              <div className={styles.memSection}>
                <span className={styles.memSectionLabel}><Eye size={11} strokeWidth={2} /> Legge</span>
                <div className={styles.memActorList}>
                  {mem.readers.map((r, i) => (
                    <ActorChip key={i} {...r} mpByKey={mpByKey} />
                  ))}
                </div>
              </div>
              </div>
            </Card>
          );
        })}
      </div>

      <p className={styles.memoriesFooter}>
        <strong>Nota architetturale:</strong> non esiste un "agente esperto dell'offerta" dedicato. Il ruolo è coperto da tre agenti che lavorano insieme: <strong>Scenario Generator</strong> (genera scenari coerenti col brand del cliente) + <strong>KB Tool in modalità cliente</strong> (consultazione isolata per ogni cliente) + <strong>Leader Coach</strong> (sintesi su richiesta durante il coaching). Se in fase di uso emergerà il bisogno di una sintesi più specialistica, verrà aggiunto come 16° agente, ma solo quando i dati confermeranno il bisogno.
      </p>
    </div>
  );
}
