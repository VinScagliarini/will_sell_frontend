import { FIT_LEGEND } from '../lib/calc.js';

export default function FitLegend() {
  return (
    <div className="ke-fit-legend">
      <div className="ke-fit-legend-title">Legenda: Lacuna iniziale → Rischio residuo dopo iterazioni KB</div>
      {FIT_LEGEND.map((item, i) => (
        <div key={i} className="ke-fit-legend-row">
          <span className={`ke-badge ke-${item.colorStart}`}>{item.start}</span>
          <span style={{ opacity: 0.5, fontSize: 11 }}>→</span>
          <span className={`ke-badge ke-${item.colorEnd}`}>{item.end}</span>
          <span className="ke-fit-legend-desc">{item.meaning}</span>
        </div>
      ))}
    </div>
  );
}
