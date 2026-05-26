import styles from './ChatBubble.module.css';

const ROLE_LABELS = { user: 'Tu', buyer: 'Buyer', coach: 'Leader Coach' };

export function ChatBubble({ role = 'user', text, showRoleLabel = false, children }) {
  const rowClass = [styles.row, styles[role]].join(' ');
  return (
    <div className={rowClass}>
      {role === 'coach' && <div className={styles.coachAvatar} aria-hidden>WS</div>}
      <div className={styles.bubble}>
        {showRoleLabel && <span className={styles.role}>{ROLE_LABELS[role] || role}</span>}
        {text || children}
      </div>
    </div>
  );
}
