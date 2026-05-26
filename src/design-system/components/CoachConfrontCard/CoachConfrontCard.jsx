import { ChatInput } from '../ChatInput/ChatInput.jsx';
import styles from './CoachConfrontCard.module.css';

export function CoachConfrontCard({
  title = 'Confrontati con il tuo coach',
  placeholder = 'Lorem ipsum',
  iconLabel = 'WS',
  showPlus = true,
  onSend,
  onMic,
  onPlus,
}) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.icon} aria-hidden>{iconLabel}</div>
        <h3 className={styles.title}>{title}</h3>
      </div>
      <ChatInput
        placeholder={placeholder}
        showPlus={showPlus}
        onSend={onSend}
        onMic={onMic}
        onPlus={onPlus}
      />
    </div>
  );
}
