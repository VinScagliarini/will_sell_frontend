export default function Stepper({ steps, current, onSelect }) {
  return (
    <div className="stepper">
      <div className="stepper__bar">
        <div
          className="stepper__fill"
          style={{ width: `${(current / steps.length) * 100}%` }}
        />
      </div>
      <div className="stepper__row">
        {steps.map(step => (
          <div
            key={step.n}
            className={`step-node ${step.n === current ? 'step-node--active' : ''}`}
            onClick={() => onSelect(step.n)}
          >
            <div className="step-node__circle">A{step.n}</div>
            <div className="step-node__label">{step.label}</div>
            <div className={`step-node__tag step-node__tag--${step.tag}`}>
              {step.tagLabel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
