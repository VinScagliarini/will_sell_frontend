import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Card } from '../../../design-system/components/Card/Card.jsx';
import { AGENT_META, GROUPS } from '../agent-metadata.js';
import { AgentTypologyBadge } from '../shared/AgentTypologyBadge.jsx';
import styles from '../agents.module.css';

function StatusBadge({ state }) {
  if (state === 'complete') return <span className={styles.badgeLiveDS}>LIVE</span>;
  if (state === 'partial') return <span className={styles.badgeEvolvingDS}>EVOLVING</span>;
  return <span className={styles.badgeUnknownDS}>{state || 'TBD'}</span>;
}

export function AgentsList({ data }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const entries = data.metaprompts.map((m) => {
    const key = m.file.replace('.md', '');
    return { ...m, key, meta: AGENT_META[key] };
  }).filter((e) => e.meta);

  const visible = entries.filter((e) => {
    if (query) {
      const q = query.toLowerCase();
      if (
        !e.meta.label.toLowerCase().includes(q) &&
        !(e.meta.role_short || '').toLowerCase().includes(q) &&
        !e.key.toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });

  return (
    <>
      <div className={styles.rubricaToolbar}>
        <label className={styles.rubricaSearch}>
          <Search size={14} strokeWidth={2} />
          <input
            type="text"
            placeholder="Cerca per nome, ruolo, file…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {GROUPS.map(g => {
        const agentsInGroup = visible.filter(e => e.meta.group === g.key);
        if (agentsInGroup.length === 0) return null;
        return (
          <section key={g.key} id={`group-${g.key}`} className={styles.groupSection}>
            <header className={styles.groupHeader}>
              <h2 className={styles.groupTitle}>{g.label}</h2>
              <p className={styles.groupDesc}>{g.desc}</p>
            </header>

            <div className={styles.rubricaGrid}>
              {agentsInGroup.map((e) => {
                const Icon = e.meta.icon;
                return (
                  <Card
                    key={e.key}
                    variant="interactive"
                    onClick={() => navigate(`/metaprompts/agents/${e.name}`)}
                  >
                    <div className={styles.rubricaCardInner}>
                      <div className={styles.rubricaCardHead}>
                        <div className={styles.rubricaCardIcon} style={{ background: e.meta.color }}>
                          {Icon && <Icon size={20} strokeWidth={1.5} color="white" />}
                        </div>
                        <div className={styles.rubricaCardTitleBlock}>
                          <h3 className={styles.rubricaCardTitle}>{e.meta.label}</h3>
                          <AgentTypologyBadge group={e.meta.group} size="sm" />
                        </div>
                        <StatusBadge state={e.state} />
                      </div>

                      {e.meta.role_short && (
                        <p className={styles.rubricaCardRole}>{e.meta.role_short}</p>
                      )}

                      <div className={styles.rubricaCardFooter}>
                        <span className={styles.rubricaCardFile}>{e.file}</span>
                        <span>{e.loc} righe</span>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}

      {visible.length === 0 && (
        <p className={styles.rubricaEmpty}>Nessun agente trovato per "{query}".</p>
      )}
    </>
  );
}
