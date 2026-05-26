import { useState } from 'react';
import { GLOSSARY } from '../glossary-data.js';
import styles from './shared.module.css';

export function Glossary({ term, children }) {
  const [open, setOpen] = useState(false);
  const entry = GLOSSARY[term];
  if (!entry) return <span>{children}</span>;

  return (
    <span
      className={styles.glossaryTerm}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      role="button"
      aria-label={`${entry.label}: ${entry.explanation}`}
    >
      {children}
      {open && (
        <span className={styles.glossaryTooltip} role="tooltip">
          <strong>{entry.label}</strong>
          <span>{entry.explanation}</span>
        </span>
      )}
    </span>
  );
}
