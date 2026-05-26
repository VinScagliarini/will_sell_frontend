import { useNavigate } from 'react-router-dom';
import { AGENT_META } from '../agent-metadata.js';
import { AgentTypologyBadge } from './AgentTypologyBadge.jsx';
import styles from './shared.module.css';

export function AgentChip({ agentKey, size = 'md', showTypology = true, mpName }) {
  const navigate = useNavigate();
  const meta = AGENT_META[agentKey];
  if (!meta) return null;
  const Icon = meta.icon;
  const iconSize = size === 'sm' ? 14 : 16;

  return (
    <button
      type="button"
      className={size === 'sm' ? styles.chipSm : styles.chipMd}
      style={{
        background: `color-mix(in srgb, ${meta.color} 14%, transparent)`,
        color: meta.color,
        borderColor: `color-mix(in srgb, ${meta.color} 40%, transparent)`,
      }}
      onClick={() => mpName && navigate(`/rubrica/agents/${mpName}`)}
      title={meta.role_short}
    >
      {Icon && <Icon size={iconSize} strokeWidth={1.8} />}
      <span className={styles.chipLabel}>{meta.label}</span>
      {showTypology && <AgentTypologyBadge group={meta.group} size="sm" />}
    </button>
  );
}
