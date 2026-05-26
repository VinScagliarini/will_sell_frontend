import styles from './CoachAvatar.module.css';

export function CoachAvatar({ name = 'Leader Coach', initial = 'WS', role = 'Leader Coach' }) {
  return (
    <div className={styles.row}>
      <div className={styles.avatar} aria-hidden>{initial}</div>
      <div className={styles.info}>
        <span className={styles.role}>{role}</span>
        <span className={styles.name}>{name}</span>
      </div>
    </div>
  );
}
