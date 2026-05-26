import { useEffect, useMemo, useState } from 'react';
import { FilterPills } from '../../design-system/components/FilterPills/FilterPills.jsx';
import { GradientBlobCard } from '../../design-system/components/GradientBlobCard/GradientBlobCard.jsx';
import { coachData } from '../../lib/coachData.js';
import styles from './CoachLibrary.module.css';

const FILTERS = [
  { value: 'tutti', label: 'Tutti' },
  { value: 'cliente', label: 'Cliente' },
  { value: 'offerta', label: 'Offerta' },
  { value: 'missione', label: 'Missione' },
];

export default function CoachLibrary({ onSelectScenario }) {
  const [scenarios, setScenarios] = useState([]);
  const [filter, setFilter] = useState('tutti');

  useEffect(() => {
    coachData.scenarios()
      .then((s) => setScenarios(s.scenarios))
      .catch((e) => console.error('[library] load failed:', e));
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'tutti') return scenarios;
    return scenarios.filter((s) => s.type === filter);
  }, [scenarios, filter]);

  return (
    <section className={styles.library}>
      <header className={styles.header}>
        <h2 className={styles.title}>LIBRERIA</h2>
        <p className={styles.caption}>Tutti gli scenari disponibili, filtrabili per categoria.</p>
      </header>

      <FilterPills items={FILTERS} active={filter} onSelect={setFilter} />

      <div className={styles.grid}>
        {filtered.map((s) => (
          <GradientBlobCard
            key={s.id}
            category={s.type}
            title={s.title.toUpperCase()}
            description={s.subtitle}
            onClick={() => onSelectScenario(s.id)}
          />
        ))}
        {filtered.length === 0 && (
          <p className={styles.empty}>Nessuno scenario per questa categoria.</p>
        )}
      </div>
    </section>
  );
}
