import styles from './Tabs.module.css';

export function Tabs({ items, active, onSelect, variant = 'pill' }) {
  const containerClass = [styles.tabs, variant === 'segmented' && styles.tabsSegmented]
    .filter(Boolean).join(' ');
  return (
    <div className={containerClass} role="tablist">
      {items.map((item) => {
        const isActive = item.value === active;
        const tabClass = [
          styles.tab,
          variant === 'segmented' && styles.tabSegmented,
          isActive && (variant === 'segmented' ? styles.tabSegmentedActive : styles.tabActive),
        ].filter(Boolean).join(' ');
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={tabClass}
            onClick={() => onSelect(item.value)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
