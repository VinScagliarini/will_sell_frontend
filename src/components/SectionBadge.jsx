import styles from './SectionBadge.module.css';

const LABELS = {
  live: 'live',
  partial: 'partial',
  mock: 'mock',
  placeholder: 'placeholder',
};

export function SectionBadge({ status = 'placeholder' }) {
  const className = [styles.badge, styles[status]].join(' ');
  return (
    <span className={className}>
      <span className={styles.dot} />
      {LABELS[status]}
    </span>
  );
}
