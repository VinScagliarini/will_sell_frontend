export default function Slider({ percent = 50, label, leftLabel, rightLabel, value }) {
  return (
    <>
      {label && (
        <div className="form-label">
          {label}
          {value !== undefined && <span className="slider__value">{value}</span>}
        </div>
      )}
      <div className="slider">
        <div className="slider__fill" style={{ width: `${percent}%` }} />
        <div className="slider__knob" style={{ left: `calc(${percent}% - 8px)` }} />
      </div>
      {(leftLabel || rightLabel) && (
        <div className="slider__labels">
          <span>{leftLabel}</span>
          <span>{rightLabel}</span>
        </div>
      )}
    </>
  );
}
