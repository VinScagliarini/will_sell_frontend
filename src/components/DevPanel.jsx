/**
 * Pannello "razionale di sviluppo" mostrato accanto a ogni step.
 * Children = corpo del pannello; il chrome è qui.
 */
export default function DevPanel({ title, children }) {
  return (
    <aside className="dev-panel">
      <span className="dev-panel__tag">Razionale di sviluppo</span>
      <h3>{title}</h3>
      {children}
    </aside>
  );
}

export function DevSection({ heading, children }) {
  return (
    <>
      <h4>{heading}</h4>
      {children}
    </>
  );
}

export function DataFlow({ children }) {
  return <div className="dev-panel__data-flow">{children}</div>;
}
