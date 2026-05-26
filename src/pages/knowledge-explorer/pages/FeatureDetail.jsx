import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { normFit, fitColor, cleanFileTitle } from '../lib/calc.js';
import FitLegend from '../components/FitLegend.jsx';
import GapTracker from '../components/GapTracker.jsx';
import Section from '../components/Section.jsx';
import { MarkdownRenderer } from '../../../lib/MarkdownRenderer.jsx';

export default function FeatureDetail({ data }) {
  const { id } = useParams();
  const nav = useNavigate();
  const [openFiles, setOpenFiles] = useState(new Set());
  const f = data.features.find(x => x.id === id);
  if (!f) return <div style={{ padding: 40 }}>Feature non trovata</div>;

  const toggleFile = (i) => {
    setOpenFiles(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const booksToprocure = data.books_to_procure.filter(b => b.features.includes(f.id));
  const booksIntegrated = [];
  const seenTitles = new Set();
  for (const it of f.iterations || []) {
    for (const src of it.sources_found || []) {
      if (src.type === 'book' && !seenTitles.has(src.title)) {
        seenTitles.add(src.title);
        booksIntegrated.push({ ...src, iter: it.num });
      }
    }
  }
  const allBooks = [
    ...booksIntegrated.map(b => ({ ...b, _integrated: true })),
    ...booksToprocure.map(b => ({ ...b, _integrated: false, status: 'DA PROCURARE' })),
  ];
  const iterColors = {
    teal: 'var(--brand)',
    purple: 'var(--app-ai-accent)',
    blue: 'var(--brand)',
    'dark-teal': 'var(--brand-deep)',
  };

  return (
    <div className="ke-dashboard-wrap">
      <div className="ke-back-btn" onClick={() => nav('/')}>← Torna alla dashboard</div>

      {/* HEADER */}
      <div className="ke-feature-header">
        <div className="ke-fit-badges">
          <span className={`ke-badge ke-${fitColor(f.fit_start)}`}>{normFit(f.fit_start)}</span>
          <span style={{ opacity: 0.5 }}>→</span>
          <span className={`ke-badge ke-${fitColor(f.fit_end)}`}>{normFit(f.fit_end)}</span>
          <span style={{ marginLeft: 16, fontSize: 12, opacity: 0.7 }}>{f.file_count} file · {(f.total_chars / 1000).toFixed(0)}K chars</span>
        </div>
        <h2>{f.id}: {f.name}</h2>
      </div>

      {/* LEGENDA FIT */}
      <FitLegend />

      {/* VALORE DELLA CONOSCENZA INTEGRATA */}
      {f.knowledge_value && (
        <Section title="Valore della conoscenza integrata" icon="💎" color="purple">
          <p className="ke-body-text">{f.knowledge_value}</p>
        </Section>
      )}

      {/* DESCRIZIONE ESTESA */}
      <Section title="Cos'è questa feature" icon="📋" color="indigo">
        <p className="ke-body-text">{f.description}</p>
      </Section>

      {/* FONTI LOGOTEL */}
      {f.logotel_sources && f.logotel_sources.length > 0 && (
        <Section title="Fonti Logotel di partenza" icon="📁" color="indigo">
          {f.logotel_sources.map((s, i) => (
            <div key={i} className="ke-source-block">
              <div className="ke-source-file">{s.file}</div>
              <div className="ke-source-desc">{s.description}</div>
            </div>
          ))}
        </Section>
      )}

      {/* LACUNE CON PROGRESS TRACKER */}
      {f.gaps && f.gaps.length > 0 && <GapTracker gaps={f.gaps} />}

      {/* LOG ITERAZIONI (versioning) */}
      {f.iterations && f.iterations.length > 0 && (
        <Section title="Log iterazioni (versioning)" icon="🔄" color="purple">
          {f.iterations.map((it, i) => (
            <div key={i} className="ke-iteration-block" style={{ borderLeftColor: iterColors[it.color] || 'var(--app-ai-accent)' }}>
              <div className="ke-iter-header">
                <span className="ke-iter-num" style={{ background: iterColors[it.color] || 'var(--app-ai-accent)' }}>ITER {it.num}</span>
                <span className="ke-iter-title">{it.title}</span>
              </div>
              <p className="ke-iter-desc">{it.description}</p>
              <div className="ke-iter-result">→ Risultato: {it.result}</div>
              {it.sources_found && it.sources_found.length > 0 && (
                <div className="ke-iter-sources">
                  <strong>Fonti trovate:</strong>
                  {it.sources_found.map((src, j) => (
                    <div key={j} className="ke-iter-source-item">
                      <span className={`ke-tag ${src.status.includes('INTEGRATO') ? 'ke-tag-green' : src.status.includes('PROCURARE') ? 'ke-tag-orange' : 'ke-tag-grey'}`}>
                        {src.status}
                      </span>
                      {src.url ? <a href={src.url} target="_blank" rel="noopener noreferrer">{src.title}</a> : <span>{src.title}</span>}
                      {src.isbn && <span className="ke-isbn">ISBN: {src.isbn}</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* CONTRARIAN TRAIL */}
      {f.contrarian_trail && f.contrarian_trail.length > 0 && (
        <Section title="Trail contrarian + QA" icon="⚡" color="orange">
          {f.contrarian_trail.map((c, i) => (
            <div key={i} className="ke-contrarian-entry">
              <span className={`ke-badge ke-${fitColor(c.verdict.split(' ')[0])}`}>{c.version}: {c.verdict}</span>
              <p>{c.detail}</p>
            </div>
          ))}
        </Section>
      )}

      <div className="ke-two-col">
        {/* FILE NELLA KB — Accordion */}
        <Section title={`File nella Knowledge Base (${f.files.length})`} icon="📦" color="teal">
          <div className="ke-file-accordion">
            {f.files.map((fi, i) => {
              const isOpen = openFiles.has(i);
              return (
                <div key={i} className={`ke-file-acc-item${isOpen ? ' open' : ''}`}>
                  <div className="ke-file-acc-header" onClick={() => toggleFile(i)}>
                    <span className="ke-file-acc-chevron">{isOpen ? '▾' : '▸'}</span>
                    <span className="ke-file-acc-title">{cleanFileTitle(fi)}</span>
                    <span className="ke-file-acc-size">{(fi.chars / 1000).toFixed(1)}K</span>
                  </div>
                  {isOpen && (
                    <div className="ke-file-acc-body">
                      <div className="ke-file-acc-filename">{fi.filename}</div>
                      {fi.rag_use && <div className="ke-file-acc-desc">{fi.rag_use}</div>}
                      {fi.source && <div className="ke-file-acc-desc" style={{ fontStyle: 'italic' }}>{fi.source}</div>}
                      <div className="ke-tags" style={{ marginTop: 6 }}>
                        <span className="ke-tag">{fi.type}</span>
                        <span className="ke-tag ke-tag-chars">{(fi.chars / 1000).toFixed(1)}K chars</span>
                        {fi.qa_status && <span className="ke-tag ke-tag-green">{fi.qa_status.slice(0, 50)}</span>}
                        {fi.cross_reference && fi.cross_reference.length > 0 && (
                          Array.isArray(fi.cross_reference)
                            ? fi.cross_reference.map((cr, ci) => <span key={ci} className="ke-tag ke-tag-orange">→ {cr.split('/').pop()}</span>)
                            : <span className="ke-tag ke-tag-orange">→ {fi.cross_reference.split('/').pop()}</span>
                        )}
                      </div>
                      {fi.urls && fi.urls.length > 0 && (
                        <div className="ke-file-urls">
                          {fi.urls.slice(0, 3).map((u, j) => (
                            <a key={j} href={u} target="_blank" rel="noopener noreferrer" className="ke-file-url">{u.length > 50 ? u.slice(0, 50) + '...' : u}</a>
                          ))}
                        </div>
                      )}
                      {/* CONTENUTO MD del file — speculare a MetapromptDetail rubrica agenti */}
                      {fi.content && (
                        <div className="ke-file-acc-md-content">
                          <div className="ke-file-acc-md-header">Contenuto del documento</div>
                          <div className="ke-file-acc-md-body">
                            <MarkdownRenderer content={fi.content} />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Section>

        <div>
          {/* LIBRI DI RIFERIMENTO — integrati + da procurare */}
          {allBooks.length > 0 && (
            <Section title={`Libri di riferimento (${allBooks.length})`} icon="📚" color="purple">
              {allBooks.map((b, i) => {
                const integrated = b._integrated && b.status && b.status.startsWith('INTEGRATO');
                const borderColor = integrated ? 'var(--brand-deep)' : 'var(--app-warning)';
                return (
                  <div key={i} className="ke-book-card" style={{ borderLeft: `3px solid ${borderColor}`, marginBottom: 10 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <span style={{
                          fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 10,
                          background: integrated ? 'var(--brand-deep)' : 'rgba(253,184,75,0.15)',
                          color: integrated ? 'white' : 'var(--app-warning)',
                          border: integrated ? 'none' : '1px solid rgba(253,184,75,0.4)',
                        }}>
                          {integrated ? '✓ INTEGRATO' : '⬜ DA PROCURARE'}
                        </span>
                        {b.iter && <span style={{ fontSize: 9, color: 'var(--app-text-muted)' }}>ITER {b.iter}</span>}
                      </div>
                      <div className="ke-book-title">{b.title}</div>
                      {b.author && <div className="ke-book-author">{b.author}</div>}
                      {b.description && <div className="ke-book-desc">{b.description}</div>}
                      {b.isbn && <div className="ke-book-isbn">ISBN: {b.isbn}</div>}
                    </div>
                    {b.price && <div className="ke-book-price">{b.price}</div>}
                  </div>
                );
              })}
            </Section>
          )}

          {/* URL RACCOLTI */}
          {f.all_urls && f.all_urls.length > 0 && (
            <Section title="Fonti web raccolte" icon="🔗" color="blue">
              <div className="ke-url-list">
                {f.all_urls.map((u, i) => (
                  <a key={i} href={u} target="_blank" rel="noopener noreferrer" className="ke-url-item">
                    {u.length > 70 ? u.slice(0, 70) + '...' : u}
                  </a>
                ))}
              </div>
            </Section>
          )}
        </div>
      </div>

      {/* COME FUNZIONA NEL SALES COACH */}
      <Section title="Come questa conoscenza fa funzionare il Sales Coach" icon="⚙️" color="green">
        {typeof f.how_works === 'object' && f.how_works !== null ? (
          <>
            <p className="ke-body-text ke-hw-description">{f.how_works.description}</p>
            {f.how_works.examples && f.how_works.examples.length > 0 && (
              <div className="ke-hw-examples">
                <h4 className="ke-hw-examples-title">Esempi concreti</h4>
                {f.how_works.examples.map((ex, i) => (
                  <div key={i} className="ke-hw-example-card">
                    <div className="ke-hw-example-header">
                      <span className="ke-hw-example-num">{i + 1}</span>
                      <span className="ke-hw-example-title">{ex.title}</span>
                    </div>
                    <ul className="ke-hw-journey-steps">
                      {ex.steps.map((step, j) => (
                        <li key={j} className="ke-hw-step">{step}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="ke-body-text">{f.how_works}</p>
        )}
      </Section>
    </div>
  );
}
