import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Workflow } from 'lucide-react';
import { UX_LANES } from './flow-data.js';
import { UxStepCard } from './UxStepCard.jsx';
import { SystemPanel } from './SystemPanel.jsx';
import { Glossary } from '../shared/Glossary.jsx';
import styles from './flow.module.css';

/**
 * Pagina flusso UX × Agenti.
 *
 * @param {object} data - agent registry
 * @param {string|null} [filterLane] - lane key per filtrare a 1 lane (es. 'coach', 'manager').
 *   Null/undefined (default) = tutte le lane tranne 'manager' (manager va in ManagerUXPage esplicitamente).
 */
export default function FlowUxPage({ data, filterLane = null }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openPanel, setOpenPanel] = useState(null); // { lane, step, idx }
  const [highlightId, setHighlightId] = useState(null);
  const cardRefs = useRef({});

  const mpByKey = data.metaprompts.reduce((acc, m) => {
    acc[m.file.replace('.md', '')] = m;
    return acc;
  }, {});

  const navigateTo = (agentKey) => mpByKey[agentKey];

  const lanes = filterLane !== null && filterLane !== undefined
    ? UX_LANES.filter((l) => l.key === filterLane)
    : UX_LANES.filter((l) => l.key !== 'manager');

  // Risponde a ?lane=X&step=N: scrolla alla lane, apre panel, highlight.
  useEffect(() => {
    const wantedLane = searchParams.get('lane');
    const wantedStep = searchParams.get('step');
    if (!wantedLane || wantedStep == null) return;
    const lane = UX_LANES.find((l) => l.key === wantedLane);
    const idx = parseInt(wantedStep, 10);
    if (!lane || Number.isNaN(idx) || !lane.steps[idx]) return;
    const cardId = `flow-step-${wantedLane}-${idx}`;
    const el = cardRefs.current[cardId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setOpenPanel({ lane, step: lane.steps[idx], idx: idx + 1 });
    setHighlightId(cardId);
    const t = setTimeout(() => setHighlightId(null), 2200);
    // pulisce i query params (mantiene il deep-link ma evita re-fire)
    const next = new URLSearchParams(searchParams);
    next.delete('lane');
    next.delete('step');
    setSearchParams(next, { replace: true });
    return () => clearTimeout(t);
  }, [searchParams, setSearchParams]);

  return (
    <main className={styles.page}>
      <header className={styles.heroHeader}>
        <div className={styles.heroIcon}><Workflow size={28} strokeWidth={1.5} /></div>
        <div>
          <h1 className={styles.heroTitle}>Flusso UX × Agenti</h1>
          <p className={styles.heroLede}>
            Will Sell non è un singolo cervello. È una squadra di agenti AI specializzati che si parlano tra loro per produrre il coaching del venditore. Quattro lane in scroll continuo: <strong>Coach</strong> (esperienza mobile del seller), <strong>Admin Onboarding</strong> (configurazione tenant), <strong>Scenario Governance</strong> (ciclo di vita degli scenari), <strong>Background</strong> (meccaniche always-on). Click su una schermata per aprire il pannello "Under the hood" con la sequenza degli agenti.
          </p>
        </div>
      </header>

      <p className={styles.glossaryHint}>
        Termini come <Glossary term="orchestrator">Orchestrator</Glossary>, <Glossary term="session-state">SessionState</Glossary>, <Glossary term="tool-calls">tool-call</Glossary>, <Glossary term="kb">knowledge base</Glossary>, <Glossary term="sonnet-haiku">Sonnet vs Haiku</Glossary> sono spiegati con un tooltip al passaggio del mouse.
      </p>

      <div className={styles.lanesStack}>
        {lanes.map((lane) => (
          <section key={lane.key} id={`lane-${lane.key}`} className={styles.lane} style={{ '--lane-color': lane.color }}>
            <header className={styles.laneHeader}>
              <div className={styles.laneDot} />
              <div className={styles.laneTitleBlock}>
                <h2 className={styles.laneTitle}>{lane.label}</h2>
                <p className={styles.laneIntro}>{lane.intro}</p>
              </div>
            </header>

            <div className={styles.stepsGrid}>
              {lane.steps.map((step, i) => {
                const cardId = `flow-step-${lane.key}-${i}`;
                return (
                  <UxStepCard
                    key={i}
                    cardId={cardId}
                    ref={(el) => { cardRefs.current[cardId] = el; }}
                    step={step}
                    idx={i + 1}
                    laneColor={lane.color}
                    isHighlighted={highlightId === cardId}
                    onOpenPanel={() => setOpenPanel({ lane, step, idx: i + 1 })}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {openPanel && (
        <SystemPanel
          step={openPanel.step}
          idx={openPanel.idx}
          laneColor={openPanel.lane.color}
          navigateTo={navigateTo}
          onClose={() => setOpenPanel(null)}
        />
      )}
    </main>
  );
}
