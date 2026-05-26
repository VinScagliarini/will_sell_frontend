import { forwardRef } from 'react';
import { Info } from 'lucide-react';
import { MockupRenderer } from './flow-mockups.jsx';
import styles from './flow.module.css';

/* Card di un singolo step: mostra solo il mockup smartphone (cosa vede l'utente).
   Per vedere "cosa fa il sistema sotto" → click sul mockup o sul bottone "i"
   apre il SystemPanel slide-in (pattern Manager Console). */

export const UxStepCard = forwardRef(function UxStepCard(
  { step, idx, laneColor, onOpenPanel, cardId, isHighlighted },
  ref
) {
  const className = isHighlighted
    ? `${styles.stepCard} ${styles.stepCardHighlight}`
    : styles.stepCard;
  return (
    <article
      ref={ref}
      id={cardId}
      className={className}
      style={{ '--lane-color': laneColor }}
    >
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>{idx}</span>
        <div className={styles.stepHeadText}>
          <h3 className={styles.stepTitle}>{step.title}</h3>
          <p className={styles.stepScreen}>{step.screen}</p>
        </div>
        <button
          type="button"
          className={styles.stepInfoBtn}
          onClick={onOpenPanel}
          aria-label={`Apri pannello sistema per ${step.title}`}
          title="Cosa fa il sistema sotto"
        >
          <Info size={16} strokeWidth={2} />
          <span>Under the hood</span>
        </button>
      </header>

      <button
        type="button"
        className={styles.stepMockupBtn}
        onClick={onOpenPanel}
        aria-label={`Apri pannello sistema per ${step.title}`}
      >
        {step.mockup ? (
          <MockupRenderer mockup={step.mockup} />
        ) : (
          <div className={styles.mockFallback}>mockup non disponibile</div>
        )}
      </button>
    </article>
  );
});
