import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { calcGlobalPct, normFit, fitColor } from '../lib/calc.js';

export default function Dashboard({ data }) {
  const [search, setSearch] = useState('');
  const nav = useNavigate();
  const q = search.toLowerCase();
  const filtered = data.features.filter(f =>
    !q ||
    f.name.toLowerCase().includes(q) ||
    f.description.toLowerCase().includes(q) ||
    f.files.some(fi => fi.filename.toLowerCase().includes(q) || (fi.rag_use || '').toLowerCase().includes(q))
  );
  const globalPct = calcGlobalPct(data);

  return (
    <div className="ke-dashboard-wrap">
      {/* Hero — assorbe stats + progress ring dell'header KE legacy */}
      <div className="ke-hero">
        <div className="ke-hero-text">
          <h2 className="ke-hero-title">Knowledge Base RAG</h2>
          <p className="ke-hero-subtitle">Navigazione completa con versioning, fonti e collegamenti</p>
          <div className="ke-hero-stats">
            <span><strong>{data.stats.total_files}</strong> file RAG</span>
            <span><strong>{(data.stats.total_chars / 1e6).toFixed(1)}M</strong> chars</span>
            <span><strong>{data.stats.iterations}</strong> iterazioni</span>
            <span><strong>{data.stats.contrarian_rounds}</strong> QA contrarian</span>
            {data.stats.critical_issues > 0 && (
              <span className="ke-hero-critical">
                <Link to="/validation" className="ke-hero-critical-link">{data.stats.critical_issues} issue critici</Link>
              </span>
            )}
          </div>
        </div>
        <Link to="/progress" className="ke-hero-progress">
          <div className="ke-hero-progress-label">Avanzamento<br/>Conoscenza</div>
          <div className="ke-hero-progress-ring">
            <svg viewBox="0 0 36 36" className="ke-hero-progress-svg">
              <path className="ke-hero-ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="ke-hero-ring-fill" strokeDasharray={`${globalPct}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <span className="ke-hero-progress-pct">{globalPct}%</span>
          </div>
        </Link>
      </div>

      {/* Search */}
      <input
        className="ke-search-bar"
        placeholder="Cerca feature, file, argomento, fonte…"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Quick action pills (libri / fix QA) */}
      <div style={{ marginBottom: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Link to="/books" className="ke-pill ke-purple">Libri da procurare ({data.books_to_procure.length})</Link>
        <span className="ke-pill ke-dark">{data.stats.total_files} file RAG</span>
        {data.stats.qa_files_fixed != null && (
          <span className="ke-pill ke-dark">{data.stats.qa_files_fixed} fix QA applicati</span>
        )}
      </div>

      {/* Grid feature cards */}
      <div className="ke-dashboard">
        {filtered.map(f => (
          <div key={f.id} className="ke-feature-card" onClick={() => nav(`/feature/${f.id}`)}>
            <div className="ke-num">{f.id} — {f.file_count} file · {(f.total_chars / 1000).toFixed(0)}K chars</div>
            <h3>{f.name}</h3>
            <p style={{ fontSize: 12, color: 'var(--app-text-muted)', marginBottom: 10, lineHeight: 1.4 }}>{f.description.slice(0, 180)}...</p>
            <div className="ke-meta">
              <span className={`ke-badge ke-${fitColor(f.fit_start)}`}>{normFit(f.fit_start)}</span>
              <span style={{ fontSize: 11, color: 'var(--app-text-muted)' }}>→</span>
              <span className={`ke-badge ke-${fitColor(f.fit_end)}`}>{normFit(f.fit_end)}</span>
              {(!f.iterations || f.iterations.length === 0) && (
                <span className="ke-badge ke-orange" style={{ marginLeft: 8, fontSize: 9 }}>ITER MANCANTI</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
