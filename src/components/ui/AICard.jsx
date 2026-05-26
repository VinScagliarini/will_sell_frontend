import Icon from './Icon.jsx';

export default function AICard({ heading, intro, children, ctaLabel = 'Rigenera proposte AI', onCta }) {
  return (
    <div className="ai-card">
      <div className="ai-card__head">
        <span className="ai-card__sparkle"><Icon name="sparkles" size={12} strokeWidth={2} /></span>
        {heading}
      </div>
      {intro && <p className="ai-card__intro">{intro}</p>}
      {children}
      {onCta && (
        <button className="ai-card__cta" onClick={onCta}>
          <Icon name="sparkles" size={14} strokeWidth={2} />
          {ctaLabel}
        </button>
      )}
    </div>
  );
}

export function AISuggestion({ children }) {
  return (
    <div className="ai-suggestion">
      <span className="ai-suggestion__text">{children}</span>
      <div className="ai-suggestion__actions">
        <button className="mini-btn mini-btn--accept" aria-label="Accetta">
          <Icon name="check" size={12} strokeWidth={2.5} />
          <span style={{ marginLeft: 4 }}>Accetta</span>
        </button>
        <button className="mini-btn mini-btn--edit" aria-label="Modifica">
          <Icon name="pencil" size={11} strokeWidth={2} />
          <span style={{ marginLeft: 4 }}>Edit</span>
        </button>
      </div>
    </div>
  );
}
