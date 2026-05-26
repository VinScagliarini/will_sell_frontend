import { useState } from 'react';
import { AgentChip } from '../shared/AgentChip.jsx';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import { ListOrdered, Dumbbell, MessageCircle, Package, Users, Target, Lightbulb, ShieldAlert, UserCheck } from 'lucide-react';
import styles from './architecture.module.css';

/* DUE MACRO-SEQUENZE che il venditore incontra:
   A — Allenamento quotidiano: 3 roleplay (Offerta / Cliente / Missione) generati ogni giorno
   B — Chat col Coach: confessionale sempre disponibile fuori dai roleplay
*/

const TRAINING_FLOW = [
  { actor: 'will_sell_scenario_generator', detail: 'Di prima mattina (offline): genera 3 scenari di allenamento — uno sull\'offerta del catalogo, uno su un cliente, una missione del manager.', isAgent: true },
  { actor: 'will_sell_buyer_simulator', detail: 'Pre-inizializza un personaggio buyer per ognuno dei 3 scenari.', isAgent: true },
  { actor: 'Venditore', detail: 'Apre l\'app, vede 3 card sulla Home, clicca su uno scenario.' },
  { actor: 'will_sell_leader_coach', detail: 'Briefing: presenta scenario e obiettivo. Se è il primo accesso, fa anche l\'onboarding al metodo Will Sell.', isAgent: true },
  { actor: 'UI', detail: 'Mostra il briefing al venditore: chi è il buyer, qual è il contesto, qual è l\'obiettivo.', isCode: true },
  { actor: 'Venditore', detail: 'Legge il briefing e scrive il primo turno della trattativa.' },
  { actor: 'will_sell_deescalation_classifier', detail: 'Da qui in poi gira sempre in parallelo: monitora il tono emotivo del venditore a ogni turno.', isAgent: true },
  { actor: 'will_sell_buyer_simulator', detail: 'Risponde in personaggio in italiano (30-80 parole). Non rompe mai il ruolo, anche se il venditore prova a uscire dal roleplay.', isAgent: true },
  { actor: 'will_sell_compliance_validator', detail: 'Controllo qualità in linea: ogni risposta del sistema passa di qui prima di essere mostrata (dati personali, Don\'t del brand, sconto massimo consentito).', isAgent: true },
  { actor: 'UI', detail: 'Rende il turno del buyer al venditore. La conversazione prosegue turn-by-turn.', isCode: true },
  { actor: 'will_sell_scorer', detail: 'A sessione chiusa, una sola elaborazione: analizza la trascrizione completa, calcola i punteggi sulle 6 dimensioni + coerenza col brand del cliente + indicatori di valore per il business.', isAgent: true },
  { actor: 'will_sell_coach_feedback', detail: 'Produce il debrief narrativo che il venditore vedrà a schermo. Tono e profondità cambiano in base all\'esperienza del venditore.', isAgent: true },
];

const TRAINING_TYPES = [
  {
    title: 'Roleplay offerta',
    icon: Package,
    body: (
      <>Vendita di una specifica offerta del catalogo del cliente Logotel. Il sistema mette in scena un buyer credibile per quel prodotto/servizio. L'obiettivo del venditore è arrivare al next step concreto (preventivo, follow-up, firma).</>
    ),
  },
  {
    title: 'Roleplay cliente',
    icon: Users,
    body: (
      <>Conversazione con un buyer che ha caratteristiche specifiche (azienda, ruolo, momento). Il venditore deve scoprire i bisogni reali e posizionare l'offerta sulla leva motivazionale giusta (hunt / self / tribe).</>
    ),
  },
  {
    title: 'Missione del manager',
    icon: Target,
    body: (
      <>Roleplay mirato a una fase specifica del Selling Circle (es. solo Obiezioni, solo Closing). Il Sales Manager ha approvato la missione nel pool, il sistema la propone al venditore quando rileva una lacuna su quella dimensione.</>
    ),
  },
];

const COACHCHAT_FLOW = [
  { actor: 'Venditore', detail: 'Apre la chat col coach fuori da un roleplay (es. "domani ho una vendita importante, come mi preparo?" oppure "ho appena chiuso una trattativa difficile, analizziamola insieme").' },
  { actor: 'will_sell_deescalation_classifier', detail: 'Gira in parallelo: monitora il tono emotivo del venditore.', isAgent: true },
  { actor: 'will_sell_leader_coach', detail: 'Ascolta la richiesta. Capisce se è preparazione pre-vendita o analisi post-trattativa.', isAgent: true },
  { actor: 'will_sell_kb_tool', detail: 'Se serve una base di riferimento del metodo, recupera i principi dal manuale Will Sell (Selling Circle, Metodo A.C.T., Customer Sales Excellence).', isAgent: true },
  { actor: 'will_sell_leader_coach', detail: 'Risponde da coach ATTIVO: non solo ascolta — riformula, fa challenge sulle assunzioni del venditore, propone framework concreti.', isAgent: true },
  { actor: 'will_sell_leader_coach', detail: 'Se emerge una lacuna formativa, suggerisce una missione tra quelle approvate (es. "da quello che mi dici, ti consiglierei la missione X: pratica Discovery con buyer indeciso, 4 turni").', isAgent: true },
  { actor: 'will_sell_compliance_validator', detail: 'Controllo qualità prima di mostrare la risposta al venditore.', isAgent: true },
  { actor: 'UI', detail: 'Mostra la risposta del coach + (opzionale) bottone "Avvia missione X" che porta il venditore direttamente nel roleplay suggerito.', isCode: true },
];

const COACHCHAT_VARIANTS = [
  {
    title: 'Preparazione vendita',
    icon: Lightbulb,
    body: (
      <>Il venditore ha una vendita reale in agenda. Il coach lo aiuta a prepararsi: ragionamento sul buyer, scelta del lever motivazionale, anticipazione delle obiezioni possibili.</>
    ),
  },
  {
    title: 'Analisi post-trattativa',
    icon: UserCheck,
    body: (
      <>Il venditore ha appena chiuso (o perso) una vendita reale. Il coach lo aiuta a ricostruire cosa è successo, identificare i momenti chiave, estrarre lezioni per la prossima.</>
    ),
  },
  {
    title: 'Disagio serio: sospensione welfare',
    icon: ShieldAlert,
    body: (
      <>Se il classificatore rileva disagio emotivo serio (L3), il coach interrompe il tema in discussione, riconosce la difficoltà, suggerisce di parlare col manager o con l'HR. Niente debrief metodologico in quel momento.</>
    ),
  },
];

const TABS = [
  { key: 'training', label: 'Allenamento quotidiano', icon: Dumbbell, color: '#ec4899', flow: TRAINING_FLOW, intro: "All'apertura dell'app il venditore trova 3 scenari di allenamento già pronti. Ognuno è un roleplay: una conversazione simulata col buyer su un focus diverso (offerta, cliente, missione).", variants: TRAINING_TYPES, variantsLabel: 'I 3 roleplay del giorno' },
  { key: 'coachchat', label: 'Chat col Coach', icon: MessageCircle, color: '#6366f1', flow: COACHCHAT_FLOW, intro: "Fuori dai roleplay, il venditore può aprire una conversazione libera col coach. Il coach è ATTIVO: ascolta, fa challenge sulle assunzioni, propone framework, e può suggerire una missione tra quelle approvate per allenare la lacuna emersa.", variants: COACHCHAT_VARIANTS, variantsLabel: 'Scenari tipici' },
];

function StepRow({ idx, step, mpByKey }) {
  const meta = step.isAgent ? mpByKey[step.actor] : null;
  return (
    <li className={styles.seqStep}>
      <span className={styles.seqStepNumber}>{idx + 1}</span>
      <div className={styles.seqStepBody}>
        {step.isAgent ? (
          <AgentChip agentKey={step.actor} mpName={meta?.name} />
        ) : (
          <span className={step.isCode ? styles.seqCode : styles.seqActor}>{step.actor}</span>
        )}
        <span className={styles.seqArrow}>→</span>
        <span className={styles.seqDetail}>{step.detail}</span>
      </div>
    </li>
  );
}

export function SequenceDiagram({ mpByKey }) {
  const [active, setActive] = useState(TABS[0].key);
  const tab = TABS.find((t) => t.key === active);

  return (
    <div className={styles.sequenceWrap}>
      <header className={styles.sequenceHeader}>
        <ListOrdered size={20} strokeWidth={1.6} />
        <div>
          <h3 className={styles.subHeading}>Cosa fa il venditore: due modalità</h3>
          <p className={styles.subCaption}>
            Will Sell offre al venditore due modalità di interazione. Ogni giorno trova <strong>3 roleplay pronti</strong> sulla Home (uno sull'offerta, uno su un cliente, una missione del manager), e in qualsiasi momento può aprire la <strong>chat col coach</strong> per riflettere, chiedere principi o prepararsi a una vendita reale.
          </p>
        </div>
      </header>

      <div className={styles.seqTabs}>
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              type="button"
              className={t.key === active ? styles.seqTabActive : styles.seqTab}
              style={{ '--tab-color': t.color }}
              onClick={() => setActive(t.key)}
            >
              <Icon size={16} strokeWidth={1.8} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <p className={styles.seqIntro} style={{ '--tab-color': tab.color }}>{tab.intro}</p>

      <ol className={styles.seqList}>
        {tab.flow.map((step, i) => (
          <StepRow key={i} idx={i} step={step} mpByKey={mpByKey} />
        ))}
      </ol>

      {tab.variants && (
        <>
          {tab.variantsLabel && <h4 className={styles.variantsLabel}>{tab.variantsLabel}</h4>}
          <div className={styles.variantsGrid}>
            {tab.variants.map(({ title, icon: Icon, body, tone }) => (
              <Card key={title}>
                <div className={styles.variantInner}>
                  <header className={styles.variantHeader}>
                    <span className={styles.variantTone} data-tone={tone} aria-hidden />
                    <div className={styles.variantHead}>
                      <Icon size={16} strokeWidth={1.8} />
                      <span>{title}</span>
                    </div>
                  </header>
                  <p className={styles.variantBody}>{body}</p>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
