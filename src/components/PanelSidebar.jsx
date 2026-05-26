import { LayoutPanelLeft } from 'lucide-react';
import styles from './PanelSidebar.module.css';

/**
 * Sidebar verticale del pannello di controllo.
 *
 * @param {string} macroLabel - es. "Venditore", "Manager", "Backend"
 * @param {Array} items - { key, label, icon, status, badge?, kind?, children? }
 *   children: array di { key, label, subtitle? } — renderizzate annidate quando l'item è attivo
 * @param {string} activeKey
 * @param {function} onSelect - (key) => void
 * @param {string} [activeChildKey] - chiave del sub-item attivo (per highlighting)
 * @param {function} [onSelectChild] - (childKey) => void
 */
export function PanelSidebar({
  macroLabel,
  items,
  activeKey,
  onSelect,
  activeChildKey,
  onSelectChild,
}) {
  return (
    <aside className={styles.sidebar} aria-label={`Navigazione pannello ${macroLabel}`}>
      <header className={styles.header}>
        <LayoutPanelLeft size={14} strokeWidth={1.8} aria-hidden />
        <span className={styles.headerLabel}>Pannello · {macroLabel}</span>
      </header>
      <nav className={styles.nav}>
        {items.map((item) => {
          if (item.kind === 'divider') {
            return <div key={`div-${item.key}`} className={styles.divider} role="separator" />;
          }
          const Icon = item.icon;
          const isActive = item.key === activeKey;
          const isSoon = item.status === 'soon';
          const className = [
            styles.item,
            isActive && styles.itemActive,
            isSoon && styles.itemSoon,
          ].filter(Boolean).join(' ');
          const hasChildren = isActive && Array.isArray(item.children) && item.children.length > 0;
          return (
            <div key={item.key} className={styles.itemGroup}>
              <button
                type="button"
                className={className}
                onClick={() => onSelect(item.key)}
                aria-current={isActive ? 'page' : undefined}
                aria-expanded={hasChildren ? true : undefined}
              >
                {Icon && <Icon size={16} strokeWidth={1.6} className={styles.itemIcon} aria-hidden />}
                <span className={styles.itemLabel}>{item.label}</span>
                {isSoon && <span className={styles.itemChip}>soon</span>}
                {item.badge && !isSoon && <span className={styles.itemChip}>{item.badge}</span>}
              </button>
              {hasChildren && (
                <ul className={styles.children} role="list">
                  {item.children.map((child) => {
                    const isChildActive = child.key === activeChildKey;
                    const childClassName = [
                      styles.child,
                      isChildActive && styles.childActive,
                    ].filter(Boolean).join(' ');
                    return (
                      <li key={child.key}>
                        <button
                          type="button"
                          className={childClassName}
                          onClick={() => onSelectChild && onSelectChild(child.key)}
                          aria-current={isChildActive ? 'true' : undefined}
                        >
                          <span className={styles.childLabel}>{child.label}</span>
                          {child.subtitle && (
                            <span className={styles.childSubtitle}>{child.subtitle}</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
