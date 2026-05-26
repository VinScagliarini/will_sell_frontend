import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Lightbulb, Workflow, RefreshCw, AlertTriangle, Check, ChevronDown, ChevronRight,
  ArrowRight, ArrowLeft, FileCode, Copy
} from 'lucide-react';
import { Card } from '../../design-system/components/Card/Card.jsx';
import { Button } from '../../design-system/components/Button/Button.jsx';
import { AGENT_META, GROUPS } from './agent-metadata.js';
import {
  getAgentFlowAppearances,
  getAgentArchAppearances,
  getAgentManagerAppearances,
  getAgentCatalogConsumed,
} from './agent-locations.js';
import { AgentTypologyBadge } from './shared/AgentTypologyBadge.jsx';
import styles from './MetapromptDetail.module.css';

function StatusBadge({ state, isNew }) {
  if (isNew) return <span className={styles.badgeNew}>NEW iter-003</span>;
  if (state === 'complete') return <span className={styles.badgeLive}>LIVE</span>;
  if (state === 'partial') return <span className={styles.badgeEvolving}>EVOLVING</span>;
  return <span className={styles.badgeTBD}>{state || 'unknown'}</span>;
}

export default function MetapromptDetail({ data }) {
  const navigate = useNavigate();
  const { name } = useParams();
  const [showRaw, setShowRaw] = useState(false);
  const [showEvolution, setShowEvolution] = useState(false);
  const [copied, setCopied] = useState(false);

  const metaprompt = data.metaprompts.find((m) => m.name === name);

  if (!metaprompt) {
    return (
      <main className={styles.page}>
        <button type="button" className={styles.backLink} onClick={() => navigate('/metaprompts')}>
          <ArrowLeft size={16} strokeWidth={1.6} />
          Rubrica agenti
        </button>
        <p style={{ color: 'var(--ws-color-text-muted)' }}>Metaprompt non trovato: <code>{name}</code></p>
      </main>
    );
  }

  const agentKey = metaprompt.file.replace('.md', '');
  const meta = AGENT_META[agentKey];
  const group = meta ? GROUPS.find((g) => g.key === meta.group) : null;
  const isNew = meta?.evolution?.length === 1 && meta.evolution[0].iter === 'iter-003';
  const flowAppearances = getAgentFlowAppearances(agentKey);
  const archAppearances = getAgentArchAppearances(agentKey);
  const mgrAppearances = getAgentManagerAppearances(agentKey);
  const catalogConsumed = getAgentCatalogConsumed(agentKey);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(metaprompt.content || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className={styles.page}>
      <button type="button" className={styles.backLink} onClick={() => navigate('/metaprompts')}>
        <ArrowLeft size={16} strokeWidth={1.6} />
        Rubrica agenti
      </button>

      {/* HERO compatto */}
      <header className={styles.heroCard}>
        {meta && (
          <span className={styles.bigIcon} style={{ background: meta.color }}>
            <meta.icon size={28} strokeWidth={1.5} color="white" />
          </span>
        )}
        <div className={styles.headerText}>
          <p className={styles.headerEyebrow}>{group ? group.label : 'Sistema Agentico'}</p>
          <h1 className={styles.title}>{meta?.label || metaprompt.display_name}</h1>
          {meta?.role_short && <p className={styles.roleShort}>{meta.role_short}</p>}
          <div className={styles.heroMeta}>
            {meta && <AgentTypologyBadge group={meta.group} size="sm" />}
            <StatusBadge state={metaprompt.state} isNew={isNew} />
            <span className={styles.metaPill}><FileCode size={12} strokeWidth={2} /> {metaprompt.file}</span>
            <span className={styles.metaPill}>{metaprompt.loc} righe</span>
            {metaprompt.iter_source && (
              <span className={styles.metaPill}>audit · {metaprompt.iter_source}</span>
            )}
          </div>
        </div>
      </header>

      {/* METAPROMPT OPERATIVO — box dark elevato, subito sotto hero */}
      <Card variant="elevated">
        <div className={styles.metapromptBoxHeader}>
          <div className={styles.metapromptBoxTitle}>
            <FileCode size={16} strokeWidth={1.8} />
            <strong>Metaprompt operativo</strong>
            <span className={styles.metapromptBoxMeta}>· {metaprompt.file} · {metaprompt.loc} righe</span>
          </div>
          <div className={styles.metapromptBoxActions}>
            <Button variant="ghost" size="sm" onClick={handleCopy}>
              {copied ? <Check size={14} strokeWidth={2.2} /> : <Copy size={14} strokeWidth={2} />}
              {copied ? ' Copiato' : ' Copia raw'}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setShowRaw(!showRaw)}>
              {showRaw ? <ChevronDown size={14} strokeWidth={2} /> : <ChevronRight size={14} strokeWidth={2} />}
              {showRaw ? ' Nascondi' : ' Mostra'}
            </Button>
          </div>
        </div>
        {showRaw && (
          <pre className={styles.metapromptCode}>
            <code>{metaprompt.content}</code>
          </pre>
        )}
      </Card>

      {meta ? (
        <>
          {/* PERCHÉ ESISTE */}
          <Card>
            <div className={styles.sectionTitle}>
              <Lightbulb size={18} strokeWidth={1.8} color={meta.color} />
              <h2>Perché esiste</h2>
            </div>
            <p className={styles.sectionBody}>{meta.pitch}</p>
          </Card>

          {/* DOVE INTERVIENE */}
          {meta.ux && meta.ux.length > 0 && (
            <Card>
              <div className={styles.sectionTitle}>
                <Workflow size={18} strokeWidth={1.8} color={meta.color} />
                <h2>Dove interviene nell'esperienza</h2>
              </div>
              <p className={styles.sectionSubtitle}>
                Touchpoint concreti nel prodotto Will Sell. Ogni voce descrive uno scenario reale in cui questo agente entra in scena.
              </p>
              <ul className={styles.touchpointList}>
                {meta.ux.map((tp, i) => (
                  <li key={i} className={styles.touchpoint} style={{ '--accent': meta.color }}>
                    <div className={styles.touchpointWhere}>{tp.where}</div>
                    <div className={styles.touchpointWhen}><strong>Quando:</strong> {tp.when}</div>
                    <div className={styles.touchpointRole}><strong>Cosa fa:</strong> {tp.role}</div>
                  </li>
                ))}
              </ul>
              {(flowAppearances.length > 0 || archAppearances.length > 0 || mgrAppearances.length > 0 || catalogConsumed.length > 0) && (
                <div className={styles.crossLinkBlock} style={{ '--accent': meta.color }}>
                  {flowAppearances.length > 0 && (
                    <div className={styles.crossLinkGroup}>
                      <div className={styles.crossLinkLabel}>Vai al punto esatto nel Flusso UX</div>
                      <div className={styles.crossLinkChips}>
                        {flowAppearances.map((a, i) => (
                          <button
                            key={`flow-${i}`}
                            type="button"
                            className={styles.crossLinkChip}
                            style={{ '--chip-color': a.laneColor }}
                            onClick={() => navigate(`/flow?lane=${a.laneKey}&step=${a.stepIdx}`)}
                            title={`${a.viewLabel} · ${a.laneLabel} · step ${a.stepIdx + 1}`}
                          >
                            <span className={styles.crossLinkChipEyebrow}>{a.viewLabel}</span>
                            <span className={styles.crossLinkChipTitle}>{a.stepTitle}</span>
                            <ArrowRight size={12} strokeWidth={2} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {archAppearances.length > 0 && (
                    <div className={styles.crossLinkGroup}>
                      <div className={styles.crossLinkLabel}>Vai al blocco esatto in Architettura</div>
                      <div className={styles.crossLinkChips}>
                        {archAppearances.map((a) => (
                          <button
                            key={`arch-${a.block}`}
                            type="button"
                            className={styles.crossLinkChip}
                            onClick={() => navigate(`/architecture?block=${a.block}`)}
                            title={a.subtitle}
                          >
                            <span className={styles.crossLinkChipEyebrow}>Blocco {a.block}</span>
                            <span className={styles.crossLinkChipTitle}>{a.label}</span>
                            <ArrowRight size={12} strokeWidth={2} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {mgrAppearances.length > 0 && (
                    <div className={styles.crossLinkGroup}>
                      <div className={styles.crossLinkLabel}>Vai alla zona in Manager Console</div>
                      <div className={styles.crossLinkChips}>
                        {mgrAppearances.map((a) => (
                          <button
                            key={`mgr-${a.zone}`}
                            type="button"
                            className={styles.crossLinkChip}
                            style={{ '--chip-color': '#ec4899' }}
                            onClick={() => navigate(`/manager-console?zone=${a.zone}`)}
                          >
                            <span className={styles.crossLinkChipEyebrow}>Manager Console</span>
                            <span className={styles.crossLinkChipTitle}>{a.label}</span>
                            <ArrowRight size={12} strokeWidth={2} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {catalogConsumed.length > 0 && (
                    <div className={styles.crossLinkGroup}>
                      <div className={styles.crossLinkLabel}>Cataloghi che questo agente consuma</div>
                      <div className={styles.crossLinkChips}>
                        {catalogConsumed.map((c) => (
                          <button
                            key={`cat-${c.name}`}
                            type="button"
                            className={styles.crossLinkChip}
                            style={{ '--chip-color': c.color }}
                            onClick={() => navigate(`/metaprompts/catalogs/${c.name}`)}
                          >
                            <span className={styles.crossLinkChipEyebrow}>Catalog</span>
                            <span className={styles.crossLinkChipTitle}>{c.label}</span>
                            <ArrowRight size={12} strokeWidth={2} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          )}

          {/* EVOLUZIONE — collapsible */}
          {meta.evolution && meta.evolution.length > 0 && (
            <Card variant={showEvolution ? 'default' : 'interactive'} onClick={!showEvolution ? () => setShowEvolution(true) : undefined}>
              <button
                type="button"
                className={styles.evolutionToggle}
                onClick={(e) => { e.stopPropagation(); setShowEvolution(!showEvolution); }}
              >
                <div className={styles.sectionTitle}>
                  <RefreshCw size={18} strokeWidth={1.8} color={meta.color} />
                  <h2>Come si sta evolvendo</h2>
                  <span className={styles.evolutionCount}>{meta.evolution.length} iterazioni</span>
                </div>
                {showEvolution ? <ChevronDown size={18} strokeWidth={2} /> : <ChevronRight size={18} strokeWidth={2} />}
              </button>
              {showEvolution && (
                <div className={styles.evolutionContent}>
                  <p className={styles.sectionSubtitle}>
                    Timeline delle iterazioni design-foundry che hanno toccato questo agente.
                  </p>
                  <ol className={styles.evolutionList}>
                    {meta.evolution.map((ev, i) => (
                      <li key={i} className={styles.evolutionItem}>
                        <span className={styles.evolutionDot} style={{ background: meta.color }} />
                        <div>
                          <strong className={styles.evolutionIter}>{ev.iter}</strong>
                          <p className={styles.evolutionChange}>{ev.change}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </Card>
          )}
        </>
      ) : (
        <Card>
          <p style={{ color: 'var(--ws-color-text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertTriangle size={16} strokeWidth={1.8} /> Nessun metadata UI per questo agente. Aggiungere entry in <code>agent-metadata.js</code>.
          </p>
        </Card>
      )}

    </main>
  );
}
