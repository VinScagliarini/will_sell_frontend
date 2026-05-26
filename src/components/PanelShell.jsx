import { PanelSidebar } from './PanelSidebar.jsx';
import styles from './PanelShell.module.css';

/**
 * Layout 2-col del pannello di controllo: PanelSidebar a sinistra + content a destra.
 *
 * @param {string} macroLabel - es. "Venditore"
 * @param {Array} items - vedi PanelSidebar
 * @param {string} activeKey
 * @param {function} onSelect
 * @param {string} [activeChildKey] - chiave del sub-item attivo (scroll-spy)
 * @param {function} [onSelectChild] - callback quando si clicca un sub-item
 * @param {React.ReactNode} children - content area
 */
export function PanelShell({ macroLabel, items, activeKey, onSelect, activeChildKey, onSelectChild, children }) {
  return (
    <div className={styles.shell}>
      <PanelSidebar
        macroLabel={macroLabel}
        items={items}
        activeKey={activeKey}
        onSelect={onSelect}
        activeChildKey={activeChildKey}
        onSelectChild={onSelectChild}
      />
      <main className={styles.content}>{children}</main>
    </div>
  );
}
