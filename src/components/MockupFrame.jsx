import styles from './MockupFrame.module.css';

const STATUS_LABEL = {
  live: 'Live',
  partial: 'Partial',
  soon: 'Soon',
};

/**
 * Container per mockup dell'app reale embedded nel pannello.
 * Mostra una breadcrumb-bar e wrappa i children in un container con bordo + radius.
 *
 * @param {string} breadcrumb - es. "Mockup · Venditore › Chat col Coach"
 * @param {'live'|'partial'|'soon'} status
 * @param {React.ReactNode} children
 */
export function MockupFrame({ breadcrumb, status = 'live', children }) {
  const statusClass = [styles.statusBadge, styles[`status_${status}`]].filter(Boolean).join(' ');
  return (
    <div className={styles.frame}>
      <header className={styles.barTop}>
        <span className={styles.breadcrumb}>{breadcrumb}</span>
        <span className={statusClass}>{STATUS_LABEL[status] || status}</span>
      </header>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
