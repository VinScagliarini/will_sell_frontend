import { Network, ArrowRight, ShieldCheck, Eye, Ban, Target, Sparkles } from 'lucide-react';
import { AgentChip } from '../shared/AgentChip.jsx';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import styles from './architecture.module.css';

/* Chi può evocare chi.
   Le frecce mostrano l'evocazione attiva (chiamata diretta), non i flussi dati.
   Background (Compliance + De-escalation) gira sempre, indipendentemente. */

const COACH_EVOCATIONS = [
  {
    target: 'will_sell_kb_tool',
    when: 'consultazione del metodo o dell\'offerta',
    where: 'nei momenti di confidenza col coach e quando il venditore chiede aiuto',
  },
  {
    target: 'will_sell_circle_APPROACH',
    note: '5 specialisti',
    when: 'suggerimento mirato alla fase corrente',
    where: 'durante la trattativa, quando il venditore chiede un suggerimento',
  },
  {
    target: 'will_sell_buyer_simulator',
    when: 'avvio scenario + controllo coerenza',
    where: 'all\'inizio della sessione e quando cambia lo scenario',
  },
];

const ALWAYS_ON = [
  {
    agentKey: 'will_sell_compliance_validator',
    icon: ShieldCheck,
    tag: 'prima dell\'invio',
    trigger: 'su ogni risposta AI prima di mostrarla al venditore',
    rule: "Nessuna risposta dell'AI esce dal sistema senza passare di qui. Indipendente dalla volontà di un singolo agente.",
  },
  {
    agentKey: 'will_sell_deescalation_classifier',
    icon: Eye,
    tag: 'in parallelo',
    trigger: "ad ogni messaggio del venditore durante la trattativa o nei momenti di confidenza",
    rule: "Ascolta il tono del venditore in parallelo. Quando rileva disagio serio, può sospendere o fermare il coach.",
  },
];

const OFFLINE_AGENTS = [
  {
    agentKey: 'will_sell_scorer',
    when: 'dopo la sessione',
    trigger: 'trascrizione completa + scenario giocato',
  },
  {
    agentKey: 'will_sell_coach_feedback',
    when: 'dopo la sessione',
    trigger: 'i punteggi calcolati dallo Scorer',
  },
  {
    agentKey: 'will_sell_team_aggregator',
    when: 'una volta a settimana',
    trigger: 'tutti i punteggi del team della settimana',
  },
  {
    agentKey: 'will_sell_roi_estimator',
    when: 'una volta al mese',
    trigger: 'i dati aggregati del team + il contesto del cliente',
  },
];

const RULES = [
  {
    icon: Ban,
    title: 'Mai specialista → specialista',
    body: "I 5 specialisti del Selling Circle non si chiamano mai tra loro. Le chiamate passano sempre dal Leader Coach (che decide il contesto) o dal direttore d'orchestra (che gestisce il passaggio di fase).",
  },
  {
    icon: Ban,
    title: 'Mai Buyer Simulator → Coach',
    body: "Il Buyer Simulator risponde nel personaggio, non sa nemmeno che il Coach esiste. La separazione dei ruoli è netta — non c'è rischio di contaminare la simulazione con commenti didattici.",
  },
  {
    icon: Ban,
    title: 'KB Tool è chiamato, non chiama',
    body: "È uno strumento di consultazione: nessuna informazione esce di sua iniziativa. Viene sempre chiamato dal Leader Coach o dallo Scenario Generator, solo quando serve.",
  },
];

export function EvocationDiagram({ mpByKey }) {
  const leaderCoach = mpByKey['will_sell_leader_coach'];

  return (
    <div className={styles.evocationWrap}>
      <header className={styles.sequenceHeader}>
        <Network size={20} strokeWidth={1.6} />
        <div>
          <h3 className={styles.subHeading}>Chi può chiamare chi</h3>
          <p className={styles.subCaption}>
            Le frecce non rappresentano flussi di dati: mostrano <strong>chi può chiamare chi</strong>. Il Leader Coach è il decisore principale durante la sessione. Due agenti di controllo sono sempre attivi, in parallelo, indipendenti. Gli agenti che lavorano dopo la sessione non vengono chiamati: partono automaticamente al verificarsi di certi eventi.
          </p>
        </div>
      </header>

      {/* Hero: il Leader Coach come hub di evocazione runtime */}
      <div className={styles.evocationHero}>
        <div className={styles.evocationHubBox}>
          <div className={styles.evocationHubIcon}>
            <Target size={26} strokeWidth={1.5} />
          </div>
          <div>
            <div className={styles.evocationHubTitle}>Leader Coach</div>
            <div className={styles.evocationHubSubtitle}>centro di smistamento durante la sessione · chiama gli agenti veloci tramite il regista</div>
            <AgentChip agentKey="will_sell_leader_coach" mpName={leaderCoach?.name} size="sm" showTypology={false} />
          </div>
        </div>

        <ul className={styles.evocationList}>
          {COACH_EVOCATIONS.map((e) => {
            const mp = mpByKey[e.target];
            return (
              <li key={e.target} className={styles.evocationItem}>
                <span className={styles.evocationArrow}><ArrowRight size={16} strokeWidth={2} /></span>
                <div className={styles.evocationChip}>
                  <AgentChip agentKey={e.target} mpName={mp?.name} size="sm" showTypology={false} />
                  {e.note && <span className={styles.evocationNote}>{e.note}</span>}
                </div>
                <div className={styles.evocationMeta}>
                  <div className={styles.evocationWhen}>{e.when}</div>
                  <div className={styles.evocationWhere}>{e.where}</div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Governance: always-on, indipendenti */}
      <section className={styles.governanceBlock}>
        <header className={styles.governanceHead}>
          <ShieldCheck size={16} strokeWidth={1.8} />
          <h4>Controllo — sempre attivi, mai chiamati esplicitamente</h4>
        </header>
        <div className={styles.governanceGrid}>
          {ALWAYS_ON.map(({ agentKey, icon: Icon, tag, trigger, rule }) => {
            const mp = mpByKey[agentKey];
            return (
              <Card key={agentKey}>
                <div className={styles.governanceCardInner}>
                  <div className={styles.governanceCardHead}>
                    <Icon size={16} strokeWidth={1.8} />
                    <AgentChip agentKey={agentKey} mpName={mp?.name} size="sm" showTypology={false} />
                    <span className={styles.governancePill}>{tag}</span>
                  </div>
                  <p className={styles.governanceTrigger}><strong>Trigger:</strong> {trigger}</p>
                  <p className={styles.governanceRule}>{rule}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Pipeline offline: triggered by events, not evoked */}
      <section className={styles.offlineBlock}>
        <header className={styles.offlineHead}>
          <Sparkles size={16} strokeWidth={1.8} />
          <h4>Lavori dopo la sessione — partono da eventi, non vengono chiamati</h4>
        </header>
        <ol className={styles.offlinePipeline}>
          {OFFLINE_AGENTS.map((o, i) => {
            const mp = mpByKey[o.agentKey];
            return (
              <li key={o.agentKey} className={styles.offlineStep}>
                <span className={styles.offlineStepNumber}>{i + 1}</span>
                <div className={styles.offlineStepBody}>
                  <AgentChip agentKey={o.agentKey} mpName={mp?.name} size="sm" showTypology={false} />
                  <span className={styles.offlineStepWhen}>{o.when}</span>
                  <span className={styles.offlineStepTrigger}>← {o.trigger}</span>
                </div>
                {i < OFFLINE_AGENTS.length - 1 && (
                  <span className={styles.offlineArrow}><ArrowRight size={14} strokeWidth={2} /></span>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Regole di evocazione — vincoli architetturali */}
      <section className={styles.rulesBlock}>
        <header className={styles.rulesHead}>
          <Ban size={16} strokeWidth={1.8} />
          <h4>Regole — cosa NON è permesso</h4>
        </header>
        <div className={styles.rulesGrid}>
          {RULES.map(({ icon: Icon, title, body }) => (
            <Card key={title}>
              <div className={styles.ruleCardInner}>
                <div className={styles.ruleHead}>
                  <Icon size={14} strokeWidth={2} />
                  <strong>{title}</strong>
                </div>
                <p>{body}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
