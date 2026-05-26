export default function Section({ title, icon, color, children }) {
  const colors = {
    indigo: 'var(--app-ai-accent)',
    teal: 'var(--brand)',
    purple: 'var(--app-ai-accent)',
    blue: 'var(--brand)',
    green: 'var(--brand-deep)',
    orange: 'var(--app-warning)',
    red: 'var(--app-danger)',
  };
  return (
    <div className={`ke-section ${color ? `ke-${color}` : ''}`} style={{ borderTopColor: colors[color] }}>
      <h3><span className="ke-icon">{icon}</span> {title}</h3>
      {children}
    </div>
  );
}
