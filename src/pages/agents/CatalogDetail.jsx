import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Lightbulb, Workflow, RefreshCw, FileCode, Copy, Check, ChevronDown, ChevronRight } from 'lucide-react';
import { Card } from '../../design-system/components/Card/Card.jsx';
import { Button } from '../../design-system/components/Button/Button.jsx';
import { CATALOG_META } from './catalog-metadata.js';
import { AGENT_META } from './agent-metadata.js';
import { AgentChip } from './shared/AgentChip.jsx';
import styles from './MetapromptDetail.module.css';

export default function CatalogDetail({ data }) {
  const navigate = useNavigate();
  const { name } = useParams();
  const [showRaw, setShowRaw] = useState(false);
  const [copied, setCopied] = useState(false);

  const meta = CATALOG_META[name];
  const cat = data.catalogs?.find(c => c.name === name);

  if (!meta) {
    return (
      <main className={styles.page}>
        <button className={styles.backBtn} onClick={() => navigate('/metaprompts/catalogs')}>← Rubrica · Cataloghi</button>
        <p style={{ color: 'var(--ws-color-text-muted)' }}>Catalogo non trovato: <code>{name}</code></p>
      </main>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cat?.content || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const Icon = meta.icon;
  const changelog = cat?.changelog || [];
  const version = cat?.version ? `v${cat.version}` : 'v?';

  return (
    <main className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate('/metaprompts/catalogs')}>← Rubrica · Cataloghi</button>

      {/* HERO */}
      <header className={styles.heroCard}>
        <span className={styles.bigIcon} style={{ background: meta.color }}>
          <Icon size={28} strokeWidth={1.5} color="white" />
        </span>
        <div className={styles.headerText}>
          <p className={styles.headerEyebrow}>Catalog · YAML schema</p>
          <h1 className={styles.title}>{meta.label}</h1>
          <p className={styles.roleShort}>{meta.description_short}</p>
          <div className={styles.heroMeta}>
            <span className={styles.metaPill}>{version}</span>
            {cat?.entries_count && <span className={styles.metaPill}>{cat.entries_count} entries</span>}
            {cat?.last_updated && <span className={styles.metaPill}>updated {cat.last_updated}</span>}
            <span className={styles.metaPill}><FileCode size={12} strokeWidth={2} /> {cat?.file || `${name}.yaml`}</span>
          </div>
        </div>
      </header>

      {/* YAML OPERATIVO — box elevated */}
      <Card variant="elevated">
        <div className={styles.metapromptBoxHeader}>
          <div className={styles.metapromptBoxTitle}>
            <FileCode size={16} strokeWidth={1.8} />
            <strong>YAML operativo</strong>
            <span className={styles.metapromptBoxMeta}>· {cat?.file || `${name}.yaml`}</span>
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
            <code>{cat?.content || '(content non disponibile)'}</code>
          </pre>
        )}
      </Card>

      {/* PERCHÉ ESISTE */}
      <Card>
        <div className={styles.sectionTitle}>
          <Lightbulb size={18} strokeWidth={1.8} color={meta.color} />
          <h2>Perché esiste</h2>
        </div>
        <p className={styles.sectionBody}>{meta.pitch}</p>
      </Card>

      {/* DOVE INTERVIENE */}
      <Card>
        <div className={styles.sectionTitle}>
          <Workflow size={18} strokeWidth={1.8} color={meta.color} />
          <h2>Dove interviene</h2>
        </div>
        <p className={styles.sectionSubtitle}>
          Agenti che leggono questo catalogo al runtime.
        </p>
        <ul className={styles.touchpointList}>
          {meta.consumers.map((agentKey) => {
            const agentMeta = AGENT_META[agentKey];
            const note = meta.consumer_notes?.[agentKey];
            return (
              <li key={agentKey} className={styles.touchpoint} style={{ '--accent': meta.color }}>
                <div className={styles.touchpointWhere}>
                  <AgentChip agentKey={agentKey} mpName={agentKey} />
                  {agentMeta?.label && <span style={{ marginLeft: 8 }}>{agentMeta.label}</span>}
                </div>
                {note && <div className={styles.touchpointRole}>{note}</div>}
              </li>
            );
          })}
        </ul>
      </Card>

      {/* COME SI STA EVOLVENDO */}
      {changelog.length > 0 && (
        <Card>
          <div className={styles.sectionTitle}>
            <RefreshCw size={18} strokeWidth={1.8} color={meta.color} />
            <h2>Come si sta evolvendo</h2>
            <span className={styles.evolutionCount}>{changelog.length} versioni</span>
          </div>
          <p className={styles.sectionSubtitle}>
            Timeline delle versioni del catalogo (changelog dichiarato nel YAML).
          </p>
          <ol className={styles.evolutionList}>
            {changelog.map((entry, i) => (
              <li key={i} className={styles.evolutionItem}>
                <span className={styles.evolutionDot} style={{ background: meta.color }} />
                <div>
                  <p className={styles.evolutionChange}>{entry}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      )}

      {/* FOOTER NAV */}
      <div className={styles.footerNav}>
        <Button variant="ghost" onClick={() => navigate('/metaprompts/catalogs')}>
          ← Rubrica · Cataloghi
        </Button>
      </div>
    </main>
  );
}
