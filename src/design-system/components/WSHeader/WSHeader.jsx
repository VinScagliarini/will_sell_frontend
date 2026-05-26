import styles from './WSHeader.module.css';

export function WSHeader({ userName = 'Maria', avatarSrc, onMenu, onAvatarClick }) {
  const initial = userName.trim().charAt(0).toUpperCase();
  return (
    <header className={styles.header}>
      <div className={styles.logo} aria-label="Will Sell">WILLSELL</div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.avatar}
          onClick={onAvatarClick}
          aria-label={`Profilo ${userName}`}
        >
          {avatarSrc
            ? <img src={avatarSrc} alt="" />
            : <span className={styles.avatarInitial}>{initial}</span>}
        </button>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onMenu}
          aria-label="Apri menu"
        >
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </button>
      </div>
    </header>
  );
}
