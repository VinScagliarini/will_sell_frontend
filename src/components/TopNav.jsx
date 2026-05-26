import styles from './TopNav.module.css';

const SECTIONS = [
  { value: 'home', label: 'Home' },
  { value: 'knowledge', label: 'Knowledge' },
  { value: 'agenti', label: 'Agenti' },
  { value: 'ux', label: 'UX' },
];

export function TopNav({ route, onNavigate }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <button type="button" className={styles.brand} onClick={() => onNavigate('home')}>
          WILLSELL
        </button>
        <div className={styles.links}>
          {SECTIONS.map((s) => {
            const isActive = route === s.value;
            const className = [styles.link, isActive && styles.linkActive].filter(Boolean).join(' ');
            return (
              <button key={s.value} type="button" className={className} onClick={() => onNavigate(s.value)}>
                {s.label}
              </button>
            );
          })}
        </div>
        <div className={styles.avatar} aria-hidden />
      </div>
    </nav>
  );
}

export { SECTIONS };
