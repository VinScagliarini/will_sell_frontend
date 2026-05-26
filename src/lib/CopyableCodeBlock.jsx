import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import styles from './CopyableCodeBlock.module.css';

export function CopyableCodeBlock({ content, label = 'Prompt di partenza (raw)', filename }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className={styles.box}>
      <header className={styles.head}>
        <div className={styles.titles}>
          <span className={styles.label}>{label}</span>
          {filename && <span className={styles.filename}>{filename}</span>}
        </div>
        <button type="button" className={styles.copyBtn} onClick={handleCopy}>
          {copied ? <><Check size={14} strokeWidth={2} /> copiato</> : <><Copy size={14} strokeWidth={2} /> Copia</>}
        </button>
      </header>
      <pre className={styles.pre}><code>{content || ''}</code></pre>
    </section>
  );
}
