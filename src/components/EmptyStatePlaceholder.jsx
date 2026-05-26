import { Construction } from 'lucide-react';
import { Card } from '../design-system/components/Card/Card.jsx';
import styles from './EmptyStatePlaceholder.module.css';

/**
 * Placeholder per pagine "soon" / in progettazione.
 *
 * @param {string} title - es. "Dashboard venditore"
 * @param {string} description - testo lungo che spiega cosa sarà
 * @param {string} [relatedSpec] - path relativo opzionale a una spec già scritta
 */
export function EmptyStatePlaceholder({ title, description, relatedSpec }) {
  return (
    <Card>
      <div className={styles.inner}>
        <div className={styles.iconWrap} aria-hidden>
          <Construction size={32} strokeWidth={1.5} />
        </div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        {relatedSpec && (
          <p className={styles.spec}>
            Spec: <code>{relatedSpec}</code>
          </p>
        )}
        <span className={styles.tag}>In progettazione</span>
      </div>
    </Card>
  );
}
