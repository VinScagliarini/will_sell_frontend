import { PillTag } from '../PillTag/PillTag.jsx';
import styles from './GradientBlobCard.module.css';

const CATEGORY_LABELS = { cliente: 'Cliente', offerta: 'Offerta', missione: 'Missione' };

export function GradientBlobCard({
  category = 'cliente',
  title,
  description,
  chips,
  onClick,
}) {
  const className = [styles.card, styles[category]].filter(Boolean).join(' ');
  return (
    <article className={className} onClick={onClick} role={onClick ? 'button' : undefined}>
      <div className={styles.header}>
        <PillTag category={category} label={CATEGORY_LABELS[category] || category} />
        <span className={styles.arrow} aria-hidden>→</span>
      </div>
      <div className={styles.body}>
        {title && <h3 className={styles.title}>{title}</h3>}
        {description && <p className={styles.description}>{description}</p>}
        {chips && chips.length > 0 && (
          <div className={styles.chips}>
            {chips.map((c, i) => <PillTag key={i} label={c} />)}
          </div>
        )}
      </div>
    </article>
  );
}
