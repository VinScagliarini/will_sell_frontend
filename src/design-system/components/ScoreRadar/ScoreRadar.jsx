import styles from './ScoreRadar.module.css';

const DIMENSIONS = [
  { key: 'approach', label: 'Approach' },
  { key: 'discovery', label: 'Discovery' },
  { key: 'presentation', label: 'Present.' },
  { key: 'objections', label: 'Objections' },
  { key: 'closing', label: 'Closing' },
];

const SIZE = 320;
const CENTER = SIZE / 2;
const MAX_R = (SIZE / 2) - 50;

function polar(angle, distance) {
  return { x: CENTER + distance * Math.cos(angle - Math.PI / 2), y: CENTER + distance * Math.sin(angle - Math.PI / 2) };
}

export function ScoreRadar({ scores, overall, delta }) {
  const points = DIMENSIONS.map((d, i) => {
    const angle = (i / DIMENSIONS.length) * Math.PI * 2;
    const value = scores[d.key] ?? 0;
    return polar(angle, (value / 100) * MAX_R);
  });

  const polygonPath = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const gridLevels = [25, 50, 75, 100];

  return (
    <div className={styles.wrap}>
      <svg className={styles.svg} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-label="Score radar Selling Circle">
        {gridLevels.map((lvl) => {
          const r = (lvl / 100) * MAX_R;
          const gp = DIMENSIONS.map((_, i) => polar((i / DIMENSIONS.length) * Math.PI * 2, r));
          return (
            <polygon
              key={lvl}
              points={gp.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              fill="none"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="1"
            />
          );
        })}
        {DIMENSIONS.map((d, i) => {
          const angle = (i / DIMENSIONS.length) * Math.PI * 2;
          const outer = polar(angle, MAX_R);
          const labelPos = polar(angle, MAX_R + 22);
          const valuePos = polar(angle, MAX_R + 5);
          return (
            <g key={d.key}>
              <line x1={CENTER} y1={CENTER} x2={outer.x} y2={outer.y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text x={labelPos.x} y={labelPos.y} textAnchor="middle" className={styles.labelText}>{d.label}</text>
              <text x={valuePos.x} y={valuePos.y + 14} textAnchor="middle" className={styles.valueText}>{scores[d.key] ?? 0}</text>
            </g>
          );
        })}
        <polygon
          points={polygonPath}
          fill="rgba(6, 203, 210, 0.28)"
          stroke="#06CBD2"
          strokeWidth="2"
        />
      </svg>
      <div className={styles.overallBox}>
        <span className={styles.overallLabel}>Score complessivo</span>
        <div className={styles.overallValue}>{overall}</div>
        {delta !== undefined && delta !== null && (
          <div className={[styles.delta, delta >= 0 ? styles.deltaPositive : styles.deltaNegative].join(' ')}>
            {delta >= 0 ? '↑' : '↓'} {Math.abs(delta)} vs ultima sessione
          </div>
        )}
      </div>
    </div>
  );
}
