import { useState } from 'react';
import { ITERATION_META } from '../iteration-metadata.js';
import { IterationItem } from './IterationItem.jsx';
import styles from './rubrica.module.css';

export function IterationsAccordion({ data }) {
  // Default: l'iterazione più recente aperta
  const iterIds = Object.keys(ITERATION_META);
  const mostRecent = iterIds[iterIds.length - 1];
  const [openId, setOpenId] = useState(mostRecent);

  const toggle = (id) => setOpenId((curr) => (curr === id ? null : id));

  return (
    <div className={styles.accordion}>
      {iterIds.map((id) => {
        const meta = ITERATION_META[id];
        const iter = data.iterations?.find(i => i.id === id);
        return (
          <IterationItem
            key={id}
            id={id}
            meta={meta}
            iter={iter}
            isOpen={openId === id}
            onToggle={() => toggle(id)}
          />
        );
      })}
    </div>
  );
}
