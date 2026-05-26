import { useState } from 'react';
import { Activity, ArrowRight, ArrowLeftRight } from 'lucide-react';
import { AgentChip } from '../shared/AgentChip.jsx';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import styles from './architecture.module.css';

const STATES = [
  {
    key: 'IDLE',
    label: 'IDLE',
    humanName: 'App aperta',
    description: "Il venditore ha aperto l'app ma non ha ancora iniziato un'attività. Vede la Home con i 3 roleplay del giorno.",
    color: '#64748b',
    active: [],
    transIn: "Il venditore apre l'app o torna alla Home dopo una sessione.",
    transOut: "Il venditore sceglie uno dei 3 roleplay del giorno (offerta, cliente, missione) o uno scenario dalla libreria.",
  },
  {
    key: 'BRIEF',
    label: 'BRIEF',
    humanName: 'Briefing pre-sessione',
    description: "Il coach presenta lo scenario al venditore: chi è il buyer, qual è il contesto della trattativa, qual è l'obiettivo della sessione.",
    color: '#6366f1',
    active: ['will_sell_leader_coach', 'will_sell_scenario_generator'],
    transIn: "Il venditore ha scelto uno scenario dalla Home o dalla libreria.",
    transOut: 'Il venditore legge il brief e clicca "Inizia".',
  },
  {
    key: 'MISSION_BRIEF',
    label: 'MISSION_BRIEF?',
    humanName: 'Briefing missione (opzionale)',
    description: "Solo per le missioni assegnate dal manager: il sistema spiega cosa il manager si aspetta dal venditore in questa sessione, su quale fase del Selling Circle deve focalizzarsi.",
    color: '#a855f7',
    active: ['will_sell_leader_coach'],
    transIn: "Lo scenario scelto è una missione (non un roleplay libero su offerta o cliente).",
    transOut: 'Il venditore conferma di aver letto il briefing missione.',
  },
  {
    key: 'ROLEPLAY',
    label: 'ROLEPLAY',
    humanName: 'Conversazione col buyer',
    description: "Il roleplay è in corso. Il venditore scambia turni col buyer simulato. Ogni risposta del buyer è generata in tempo reale dal Buyer Simulator nel personaggio assegnato.",
    color: '#ec4899',
    active: ['will_sell_buyer_simulator', 'will_sell_deescalation_classifier', 'will_sell_compliance_validator'],
    transIn: "Il briefing è completato e il venditore scrive il primo turno della trattativa.",
    transOut: "La sessione si chiude per uno di questi motivi: il venditore raggiunge l'obiettivo, oppure si arriva al numero massimo di turni, oppure il venditore chiude esplicitamente.",
  },
  {
    key: 'HELP_OFFER',
    label: 'HELP_OFFER',
    humanName: 'Aiuto del coach',
    description: "Il venditore ha messo in pausa il roleplay e ha chiesto un suggerimento al coach (es. 'come rispondo a questa obiezione?'). Il coach risponde inline, poi il roleplay riprende.",
    color: '#f97316',
    active: ['will_sell_leader_coach', 'will_sell_kb_tool', 'will_sell_circle_APPROACH'],
    transIn: "Il venditore chiede un hint inline o una domanda metodologica durante il roleplay.",
    transOut: 'Il coach ha consegnato il suggerimento, il venditore torna alla conversazione col buyer.',
  },
  {
    key: 'WRAP',
    label: 'WRAP',
    humanName: 'Chiusura sessione',
    description: "Il roleplay è terminato. Il sistema raccoglie il transcript completo della sessione e lo prepara per la fase successiva di calcolo punteggi.",
    color: '#14b8a6',
    active: [],
    transIn: "La conversazione col buyer si è chiusa.",
    transOut: 'Il transcript è pronto, parte automaticamente il calcolo del punteggio.',
  },
  {
    key: 'SCORE',
    label: 'SCORE',
    humanName: 'Calcolo punteggio',
    description: "Il sistema, con una sola elaborazione a fine sessione, analizza la conversazione completa e calcola i punteggi sulle 6 dimensioni del Selling Circle, la coerenza col brand del cliente e gli indicatori di valore per il business.",
    color: '#10b981',
    active: ['will_sell_scorer', 'will_sell_compliance_validator'],
    transIn: "La sessione si è chiusa con la trascrizione completa disponibile.",
    transOut: 'Lo Scorer ha prodotto la tabella dei punteggi e il controllo di conformità è andato a buon fine.',
  },
  {
    key: 'DEBRIEF',
    label: 'DEBRIEF',
    humanName: 'Feedback finale',
    description: "Il coach mostra al venditore il debrief narrativo della sessione: punti di forza, punti critici, una mossa concreta per la prossima volta. Tono e profondità del debrief cambiano in base all'esperienza del venditore.",
    color: '#22c55e',
    active: ['will_sell_coach_feedback'],
    transIn: "I punteggi sono stati calcolati e validati.",
    transOut: 'Il venditore chiude il debrief e torna alla Home.',
  },
];

export function StateMachineDiagram({ mpByKey }) {
  const [selected, setSelected] = useState(STATES[3]);

  return (
    <div className={styles.stateMachineWrap}>
      <header className={styles.sequenceHeader}>
        <Activity size={20} strokeWidth={1.6} />
        <div>
          <h3 className={styles.subHeading}>Come si svolge una sessione di allenamento</h3>
          <p className={styles.subCaption}>
            Otto fasi che il venditore attraversa, dall'apertura dell'app fino al feedback. Click su una fase per scoprire cosa accade in quel momento e quali agenti AI sono attivi.
          </p>
        </div>
      </header>

      <div className={styles.smTrack}>
        {STATES.map((state, i) => {
          const isActive = selected.key === state.key;
          const isRoleplayHelp = state.key === 'HELP_OFFER';
          return (
            <div key={state.key} className={styles.smNodeWrap}>
              <button
                type="button"
                className={isActive ? styles.smNodeActive : styles.smNode}
                style={{ '--state-color': state.color }}
                onClick={() => setSelected(state)}
              >
                {state.label}
              </button>
              {i < STATES.length - 1 && (
                <span className={styles.smArrow}>
                  {isRoleplayHelp || STATES[i + 1]?.key === 'HELP_OFFER' ? (
                    <ArrowLeftRight size={14} strokeWidth={2} />
                  ) : (
                    <ArrowRight size={14} strokeWidth={2} />
                  )}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <Card>
        <aside className={styles.smPanelInner} style={{ '--state-color': selected.color }}>
        <header className={styles.smPanelHead}>
          <span className={styles.smPanelDot} />
          <div>
            <h4 className={styles.smPanelTitle}>{selected.humanName}</h4>
            <span className={styles.smPanelCode}>{selected.label}</span>
          </div>
        </header>

        <div className={styles.smPanelBody}>
          <p className={styles.smPanelDescription}>{selected.description}</p>

          <div>
            <span className={styles.smPanelLabel}>Agenti attivi</span>
            {selected.active.length === 0 ? (
              <p className={styles.smPanelNote}>Nessun agente attivo in questa fase — è solo schermata o logica del sistema.</p>
            ) : (
              <div className={styles.smChipList}>
                {selected.active.map((agentKey) => {
                  const mp = mpByKey[agentKey];
                  return <AgentChip key={agentKey} agentKey={agentKey} mpName={mp?.name} />;
                })}
              </div>
            )}
          </div>

          <div>
            <span className={styles.smPanelLabel}>Quando inizia</span>
            <p className={styles.smPanelText}>{selected.transIn}</p>
          </div>

          <div>
            <span className={styles.smPanelLabel}>Quando finisce</span>
            <p className={styles.smPanelText}>{selected.transOut}</p>
          </div>
        </div>
        </aside>
      </Card>
    </div>
  );
}
