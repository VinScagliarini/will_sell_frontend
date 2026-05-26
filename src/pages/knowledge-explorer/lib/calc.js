// Helper puri estratti da knowledge_explorer/src/App.jsx
// Logica di calcolo gap/fit/title — nessun JSX, nessuna dipendenza React.

export function calcGapPct(gaps) {
  if (!gaps || gaps.length === 0) return { pct: 0, coperto: 0, parziale: 0, daCoprire: 0, total: 0, hasData: false };
  const normalized = gaps.map(g => typeof g === 'string' ? { status: 'da_coprire' } : g);
  const total = normalized.length;
  const coperto = normalized.filter(g => g.status === 'coperto').length;
  const parziale = normalized.filter(g => g.status === 'parziale').length;
  const daCoprire = normalized.filter(g => g.status === 'da_coprire').length;
  const pct = Math.round(((coperto + parziale * 0.5) / total) * 100);
  return { pct, coperto, parziale, daCoprire, total, hasData: true };
}

export function calcGlobalPct(data) {
  let totalG = 0, totalC = 0, totalP = 0;
  for (const f of data.features) {
    const g = calcGapPct(f.gaps);
    if (!g.hasData) continue;
    totalG += g.total;
    totalC += g.coperto;
    totalP += g.parziale;
  }
  return totalG > 0 ? Math.round(((totalC + totalP * 0.5) / totalG) * 100) : 0;
}

/* Normalizza fit values a italiano */
export const normFit = f => {
  if (!f) return '—';
  const u = f.toUpperCase();
  if (u === 'LOW' || u === 'BASSO') return 'BASSO';
  if (u === 'MEDIUM' || u === 'LOW-MED' || u === 'MEDIO') return 'MEDIO';
  if (u === 'HIGH' || u === 'ALTO') return 'ALTO';
  return f;
};

export const fitColor = f => {
  const n = normFit(f);
  if (n === 'BASSO') return 'green';
  if (n === 'ALTO') return 'red';
  return 'orange';
};

export const FIT_LEGEND = [
  { start: 'ALTO', end: 'BASSO', colorStart: 'red', colorEnd: 'green', meaning: 'La lacuna iniziale era grande, ma le iterazioni KB l\'hanno colmata — rischio residuo basso' },
  { start: 'MEDIO', end: 'BASSO', colorStart: 'orange', colorEnd: 'green', meaning: 'Lacuna moderata, ora ben coperta — contenuto solido' },
  { start: 'MEDIO', end: 'MEDIO', colorStart: 'orange', colorEnd: 'orange', meaning: 'Lacuna moderata, ancora parzialmente scoperta — servono altre iterazioni' },
  { start: 'BASSO', end: 'BASSO', colorStart: 'green', colorEnd: 'green', meaning: 'La partenza era già buona, ora eccellente — feature matura' },
  { start: 'BASSO', end: 'MEDIO', colorStart: 'green', colorEnd: 'orange', meaning: 'Gap iniziale piccolo, ma KB ancora superficiale su questo tema — arricchire contenuto' },
];

/* Costanti per Business Validation page e HistoryAccordion */
export const SEVERITY_CONFIG = {
  critico: { color: 'var(--app-danger)', label: 'CRITICO', bg: 'rgba(242,116,111,0.08)' },
  importante: { color: 'var(--app-warning)', label: 'IMPORTANTE', bg: 'rgba(253,184,75,0.08)' },
  nice_to_have: { color: 'var(--app-text-muted)', label: 'NICE TO HAVE', bg: 'rgba(107,91,122,0.08)' },
};

export const AXIS_ICONS = {
  impatto_venditori: '👥',
  lacune_metodologiche: '📋',
  credibilita: '🔬',
  competitivita: '⚔️',
  scalabilita: '📈',
  obiezioni_management: '💼',
};

export const AXIS_LABELS = {
  impatto_venditori: 'Impatto sui venditori',
  lacune_metodologiche: 'Lacune metodologiche',
  credibilita: 'Credibilità scientifica',
  competitivita: 'Competitività',
  scalabilita: 'Scalabilità e adozione',
  obiezioni_management: 'Obiezioni del management',
};

export function cleanFileTitle(fi) {
  if (fi.rag_use) {
    let t = fi.rag_use;
    t = t.replace(/^Base completa per\s*/i, '');
    t = t.replace(/^Contenuto completo per\s*/i, '');
    t = t.replace(/^Documento per\s*/i, '');
    if (t.length > 0) t = t.charAt(0).toUpperCase() + t.slice(1);
    return t;
  }
  let name = fi.filename || '';
  name = name.replace(/\.md$/, '').replace(/\.txt$/, '').replace(/\.json$/, '');
  name = name.replace(/^\d+[_-]\s*/, '');
  name = name.replace(/_/g, ' ');
  if (name.length > 0) name = name.charAt(0).toUpperCase() + name.slice(1);
  return name || 'File';
}
