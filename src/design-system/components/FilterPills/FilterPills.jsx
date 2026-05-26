import styles from './FilterPills.module.css';

export function FilterPills({ items, active, onSelect }) {
  return (
    <div className={styles.pills} role="tablist">
      {items.map((item) => {
        const isActive = item.value === active;
        const className = [styles.pill, isActive && styles.pillActive]
          .filter(Boolean).join(' ');
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={className}
            onClick={() => onSelect(item.value)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
