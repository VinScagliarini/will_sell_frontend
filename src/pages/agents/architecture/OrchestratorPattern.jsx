import { ArrowDownUp, Cpu, Database, UserRound, Drama, Target, Sparkles } from 'lucide-react';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import { AgentChip } from '../shared/AgentChip.jsx';
import { Glossary } from '../shared/Glossary.jsx';
import styles from './architecture.module.css';

const HAIKU_LOOP = [
  { key: 'will_sell_buyer_simulator', note: 'a ogni turno della conversazione' },
  { key: 'will_sell_deescalation_classifier', note: 'in parallelo, sempre in ascolto' },
  { key: 'will_sell_circle_APPROACH', note: 'nella fase di vendita giusta' },
  { key: 'will_sell_compliance_validator', note: 'prima di mandare la risposta' },
];

const SONNET_BURST = [
  { key: 'will_sell_leader_coach', note: 'prepara il brief e gli hint chiave' },
  { key: 'will_sell_kb_tool', note: 'su richiesta quando serve grounding' },
  { key: 'will_sell_scenario_generator', note: 'prima che la sessione inizi' },
];

const SONNET_OFFLINE = [
  { key: 'will_sell_scorer', note: 'subito dopo la sessione' },
  { key: 'will_sell_coach_feedback', note: 'subito dopo la sessione' },
  { key: 'will_sell_team_aggregator', note: 'una volta a settimana' },
  { key: 'will_sell_roi_estimator', note: 'una volta al mese' },
];

function AgentBox({ agentKey, note, mpByKey }) {
  const mp = mpByKey[agentKey];
  return (
    <div className={styles.agentBox}>
      <AgentChip agentKey={agentKey} mpName={mp?.name} showTypology={false} />
      <span className={styles.agentNote}>{note}</span>
    </div>
  );
}

export function OrchestratorPattern({ mpByKey }) {
  return (
    <div className={styles.orchestratorGrid}>
      {/* ───────────────────────────────────────────────────
          Colonna A — Vista seller (DUAL: Coach + Buyer Personas)
          ─────────────────────────────────────────────────── */}
      <section className={styles.sellerView}>
        <h3 className={styles.colHeading}>Cosa vede il seller</h3>

        <div className={styles.sellerDualStack}>
          {/* Seller al centro */}
          <div className={styles.sellerNode}>
            <UserRound size={22} strokeWidth={1.5} />
            <span>Seller</span>
          </div>

          {/* Due connessioni distinte → due "voci" */}
          <div className={styles.sellerForks}>
            <div className={styles.sellerForkLeft}>
              <div className={styles.sellerForkArrow}>
                <ArrowDownUp size={16} strokeWidth={1.8} />
              </div>
              <div className={styles.sellerCoachNode}>
                <div className={styles.sellerNodeIcon}><Target size={20} strokeWidth={1.6} /></div>
                <div className={styles.sellerCoachTitle}>Will Sell Coach</div>
                <div className={styles.sellerNodeSubtitle}>voce unica · sempre presente</div>
                <div className={styles.sellerNodeTag}>Mentor / Challenger</div>
              </div>
            </div>

            <div className={styles.sellerForkRight}>
              <div className={styles.sellerForkArrow}>
                <ArrowDownUp size={16} strokeWidth={1.8} />
              </div>
              <div className={styles.sellerBuyersNode}>
                <div className={styles.sellerNodeIcon}><Drama size={20} strokeWidth={1.6} /></div>
                <div className={styles.sellerCoachTitle}>Buyer Personas</div>
                <div className={styles.sellerNodeSubtitle}>voci multiple · una per scenario</div>
                <div className={styles.sellerBuyersList}>
                  <span className={styles.buyerChip}>Maria CFO scettica</span>
                  <span className={styles.buyerChip}>Luca CTO tecnico</span>
                  <span className={styles.buyerChip}>Anna procurement</span>
                  <span className={styles.buyerChipPlus}>+ N</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className={styles.colCaption}>
          Il seller percepisce <strong>due cose distinte</strong>: un <strong>coach fisso</strong> (Will Sell) che lo accompagna sempre — onboarding, brief, hint, debrief — e <strong>diverse buyer persona</strong> con cui simula trattative. La dualità coach / simulazione è un asse portante: il coach non interpreta mai un buyer, le persona non danno mai feedback metodologico.
        </p>
      </section>

      {/* ───────────────────────────────────────────────────
          Colonna B — Vista sistema (orchestrator DUAL: Sonnet + State Machine JS)
          ─────────────────────────────────────────────────── */}
      <section className={styles.systemView}>
        <h3 className={styles.colHeading}>Cosa fa il sistema</h3>

        <div className={styles.systemStack}>
          {/* Layer 1 — UI */}
          <div className={styles.layerUI}>
            <UserRound size={16} strokeWidth={1.8} />
            <span>Seller UI</span>
          </div>
          <div className={styles.layerArrow}>
            <ArrowDownUp size={14} strokeWidth={2} />
          </div>

          {/* Layer 2 — ORCHESTRATOR DUAL: Brief Router Sonnet + State Machine JS */}
          <div className={styles.orchestratorDualWrap}>
            <header className={styles.orchestratorDualHead}>
              <Sparkles size={16} strokeWidth={1.8} />
              <strong>
                Chi orchestra il sistema — due ruoli distinti
              </strong>
            </header>

            <div className={styles.orchestratorDualGrid}>
              <div className={styles.layerOrchestratorBriefRouter}>
                <div className={styles.layerHead}>
                  <Sparkles size={16} strokeWidth={1.8} />
                  <strong>Il regista</strong>
                  <span className={styles.pillSonnet}>modello potente</span>
                </div>
                <div className={styles.layerBody}>
                  Decide <strong>cosa</strong> deve succedere in ogni momento. Legge come sta andando la sessione, sceglie quale agente veloce chiamare, e gli prepara un riassunto del contesto: che scenario stiamo giocando, chi è il cliente, in che fase del metodo siamo, quanto aiuto serve al venditore.
                </div>
              </div>

              <div className={styles.layerOrchestratorStateMachine}>
                <div className={styles.layerHead}>
                  <Cpu size={16} strokeWidth={1.8} />
                  <strong>Il direttore d'orchestra</strong>
                  <span className={styles.pillNoLLM}>logica di codice</span>
                </div>
                <div className={styles.layerBody}>
                  Tiene il <strong>ritmo</strong> della sessione: sa in che fase siamo (apertura, brief pre-roleplay, roleplay, valutazione, debrief finale) e fa scattare il momento giusto per ogni agente. Non decide cosa dire, decide quando.
                </div>
              </div>
            </div>
          </div>

          <div className={styles.layerArrow}>
            <ArrowDownUp size={14} strokeWidth={2} />
          </div>

          {/* Layer 3 — Tool calls grouped */}
          <div className={styles.toolCallsBlock}>
            <Card variant="default">
              <div className={styles.toolGroupInner}>
                <header className={styles.toolGroupHeader}>
                  <span className={styles.toolGroupTone} data-tone="haiku" aria-hidden />
                  <span className={styles.toolGroupName}>Agenti veloci</span>
                  <span className={styles.toolGroupTag}>attivi a ogni turno</span>
                </header>
                <div className={styles.toolGroupList}>
                  {HAIKU_LOOP.map(({ key, note }) => (
                    <AgentBox key={key} agentKey={key} note={note} mpByKey={mpByKey} />
                  ))}
                </div>
              </div>
            </Card>

            <Card variant="default">
              <div className={styles.toolGroupInner}>
                <header className={styles.toolGroupHeader}>
                  <span className={styles.toolGroupTone} data-tone="sonnet" aria-hidden />
                  <span className={styles.toolGroupName}>Agenti più potenti</span>
                  <span className={styles.toolGroupTag}>nei momenti chiave</span>
                </header>
                <div className={styles.toolGroupList}>
                  {SONNET_BURST.map(({ key, note }) => (
                    <AgentBox key={key} agentKey={key} note={note} mpByKey={mpByKey} />
                  ))}
                </div>
              </div>
            </Card>

            <Card variant="default">
              <div className={styles.toolGroupInner}>
                <header className={styles.toolGroupHeader}>
                  <span className={styles.toolGroupTone} data-tone="offline" aria-hidden />
                  <span className={styles.toolGroupName}>Agenti in background</span>
                  <span className={styles.toolGroupTag}>dopo la sessione</span>
                </header>
                <div className={styles.toolGroupList}>
                  {SONNET_OFFLINE.map(({ key, note }) => (
                    <AgentBox key={key} agentKey={key} note={note} mpByKey={mpByKey} />
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className={styles.layerArrow}>
            <ArrowDownUp size={14} strokeWidth={2} />
          </div>

          {/* Layer 4 — SessionState bus */}
          <div className={styles.layerSessionState}>
            <div className={styles.layerHead}>
              <Database size={18} strokeWidth={1.8} />
              <strong>
                Memoria di sessione condivisa
              </strong>
              <span className={styles.pillBus}>punto di scambio</span>
            </div>
            <div className={styles.layerBody}>
              trascritto della conversazione · stato degli agenti · scenario in corso · progressi del venditore · punteggi · livello di stress emotivo
            </div>
          </div>
        </div>

        <p className={styles.colCaption}>
          L'orchestrazione lavora a <strong>due ruoli</strong>: un decisore intelligente sceglie <em>cosa</em> chiedere agli agenti veloci, una logica di codice gestisce <em>quando</em>. Gli agenti non si parlano mai tra loro: ogni informazione passa da una memoria di sessione condivisa che fa da punto di scambio.
        </p>
      </section>
    </div>
  );
}
