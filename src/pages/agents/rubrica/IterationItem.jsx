import { useState } from 'react';
import { ChevronDown, ChevronRight, RefreshCw, Lightbulb, Workflow, FileCode, Copy, Check } from 'lucide-react';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import { Button } from '../../../design-system/components/Button/Button.jsx';
import { AgentChip } from '../shared/AgentChip.jsx';
import { CatalogChip } from '../shared/CatalogChip.jsx';
import { AGENT_META } from '../agent-metadata.js';
import detailStyles from '../MetapromptDetail.module.css';
import styles from './rubrica.module.css';

export function IterationItem({ id, meta, iter, isOpen, onToggle }) {
  const [showRaw, setShowRaw] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e?.stopPropagation();
    try {
      await navigator.clipboard.writeText(iter?.content || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const auditedAgents = iter?.audited_metaprompts ||
    Object.keys(AGENT_META).slice(0, 12);

  const auditedCatalogs = id === 'iter-001' ? [] : ['micro_behaviors', 'persona_archetypes'];
  if (id === 'iter-003') auditedCatalogs.push('manager_tags');

  const issuesBreakdown = meta.issues
    ? `${meta.issues.high} high · ${meta.issues.medium} med · ${meta.issues.low} low`
    : null;

  return (
    <Card variant={isOpen ? 'default' : 'interactive'} onClick={!isOpen ? onToggle : undefined}>
      <button
        type="button"
        className={styles.accHeader}
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
        aria-expanded={isOpen}
      >
        <div className={styles.accIcon} style={{ background: '#6366f1' }}>
          <RefreshCw size={18} strokeWidth={1.5} color="white" />
        </div>
        <div className={styles.accHeadText}>
          <div className={styles.accTitleRow}>
            <h3 className={styles.accTitle}>{meta.label}</h3>
            <span className={styles.accDate}>{meta.date}</span>
          </div>
          <p className={styles.accSubtitle}>
            {meta.scope.slice(0, 130)}{meta.scope.length > 130 ? '…' : ''}
          </p>
          {issuesBreakdown && (
            <div className={styles.accMeta}>
              <span>{meta.personas_count} personas</span>
              <span>{issuesBreakdown}</span>
              {meta.runtime_minutes && <span>~{meta.runtime_minutes}min</span>}
            </div>
          )}
        </div>
        <span className={styles.accChevron}>
          {isOpen ? <ChevronDown size={20} strokeWidth={2} /> : <ChevronRight size={20} strokeWidth={2} />}
        </span>
      </button>

      {isOpen && (
        <div className={styles.accBody}>
          {/* Report markdown box — Card elevated (pattern MetapromptDetail "Metaprompt operativo") */}
          <Card variant="elevated">
            <div className={detailStyles.metapromptBoxHeader}>
              <div className={detailStyles.metapromptBoxTitle}>
                <FileCode size={16} strokeWidth={1.8} />
                <strong>Report markdown</strong>
                <span className={detailStyles.metapromptBoxMeta}>· {id}.md{iter?.loc ? ` · ${iter.loc} righe` : ''}</span>
              </div>
              <div className={detailStyles.metapromptBoxActions}>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  {copied ? <Check size={14} strokeWidth={2.2} /> : <Copy size={14} strokeWidth={2} />}
                  {copied ? ' Copiato' : ' Copia raw'}
                </Button>
                <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setShowRaw(!showRaw); }}>
                  {showRaw ? <ChevronDown size={14} strokeWidth={2} /> : <ChevronRight size={14} strokeWidth={2} />}
                  {showRaw ? ' Nascondi' : ' Mostra'}
                </Button>
              </div>
            </div>
            {showRaw && (
              <pre className={detailStyles.metapromptCode}>
                <code>{iter?.content || '(content non disponibile)'}</code>
              </pre>
            )}
          </Card>

          {/* Scope dell'audit — Card */}
          <Card>
            <div className={detailStyles.sectionTitle}>
              <Lightbulb size={18} strokeWidth={1.8} color="#6366f1" />
              <h2>Scope dell'audit</h2>
            </div>
            <p className={detailStyles.sectionBody}>{meta.scope}</p>
          </Card>

          {/* Cosa è stato auditato — Card */}
          <Card>
            <div className={detailStyles.sectionTitle}>
              <Workflow size={18} strokeWidth={1.8} color="#6366f1" />
              <h2>Cosa è stato auditato</h2>
            </div>
            <p className={detailStyles.sectionSubtitle}>Metaprompt criticati</p>
            <div className={styles.accChipsRow}>
              {auditedAgents.map((agentKey) => (
                <AgentChip key={agentKey} agentKey={agentKey} mpName={agentKey} />
              ))}
            </div>
            {auditedCatalogs.length > 0 && (
              <>
                <p className={detailStyles.sectionSubtitle} style={{ marginTop: 16 }}>Cataloghi criticati</p>
                <div className={styles.accChipsRow}>
                  {auditedCatalogs.map((c) => <CatalogChip key={c} catalogName={c} />)}
                </div>
              </>
            )}
            {id === 'iter-003' && meta.closeout_included && (
              <div className={styles.accCloseout}>
                <strong>Chiusura HIGH residui:</strong> M-09 + C-03 + C-04 + C-05 chiusi nel follow-up 2026-05-21 (24/24 HIGH iter-003).
              </div>
            )}
          </Card>
        </div>
      )}
    </Card>
  );
}
