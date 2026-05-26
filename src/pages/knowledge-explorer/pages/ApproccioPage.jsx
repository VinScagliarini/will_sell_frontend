import { useNavigate } from 'react-router-dom';

export default function ApproccioPage({ data }) {
  const nav = useNavigate();
  const s = data.stats;

  const toRad = deg => deg * Math.PI / 180;
  const R = 165;
  const CX = 310;
  const CY = 310;
  const NR = 32;
  const LR = 222; // label radius

  const steps = [
    { icon: '📁', label: ['Elaborazione', 'KB Logotel'],        stat: 'Materiali proprietari', color: '#6366f1' },
    { icon: '🔍', label: ['Analisi lacune',  'e UVP'],          stat: `${s.total_features} feature mappate`,  color: '#8b5cf6' },
    { icon: '🌐', label: ['Deep Research',   'nuovi contenuti'], stat: 'Web + Papers',          color: '#3b82f6' },
    { icon: '⚖️', label: ['Valutazione',     'utilità'],         stat: 'Filtro qualità',        color: '#06b6d4' },
    { icon: '🧩', label: ['Trasformazione',  'in docs RAG'],     stat: `${s.total_files} file KB`,            color: '#10b981' },
    { icon: '🔒', label: ['Anonimizzazione', 'e Generalizzaz.'], stat: 'Brand → Pattern',       color: '#14b8a6' },
    { icon: '⚡', label: ['Analisi',         'Contrarian'],      stat: `${s.contrarian_rounds}+ round`,       color: '#f59e0b' },
    { icon: '💼', label: ['Business',        'Critic'],           stat: `${s.critical_issues} issue aperti`,   color: '#e53e3e' },
    { icon: '✅', label: ['Check QA',        'qualità'],          stat: `${s.qa_files_fixed} fix applicati`,   color: '#ef4444' },
    { icon: '📊', label: ['Aggiornamento',  'Scenari & Report'], stat: 'Scenari + UX',                        color: '#0ea5e9' },
    { icon: '🔄', label: ['Nuova',           'Iterazione'],      stat: `${s.iterations} iter completate`,     color: '#ec4899' },
  ];

  const phaseDescs = [
    'Analisi e strutturazione dei materiali formativi di Logotel: metodologia WILL SELL, framework di vendita, case study e contenuti proprietari. Punto di partenza per ogni ciclo.',
    'Identificazione sistematica dei gap tra la knowledge Logotel e lo stato dell\'arte globale. Analisi delle opportunità per rafforzare la UVP della piattaforma su ogni feature.',
    'Ricerca sistematica di paper accademici, studi di settore, benchmark e best practice esterne per colmare le lacune identificate nella fase precedente.',
    'Ogni contenuto trovato viene valutato: è davvero utile? È già coperto? Si sovrappone ad altro? Solo i contenuti unici e a valore reale vengono ammessi alla fase successiva.',
    'I contenuti approvati vengono trasformati in documenti strutturati ottimizzati per il retrieval RAG: chunking, metadati, cross-reference, context tags e format standardizzato.',
    'Scenari e contenuti derivati da progetti cliente vengono anonimizzati (nomi brand rimossi) e generalizzati in pattern di vendita universali. Scenari ridondanti nella stessa tipologia vengono consolidati.',
    'Ogni documento viene sottoposto ad analisi contrarian: ipotesi alternative, punti deboli, coerenza interna, eventuali contraddizioni con altri documenti già presenti in KB.',
    'Un VP Sales enterprise simula l\'acquisto di WILL SELL: ricerca dove i competitor hanno fallito, critica su 6 assi (impatto venditori, lacune, credibilità, competitività, scalabilità, obiezioni management), genera nuovi gap che abbassano il readiness %. Logica CI/CD: il 100% stabile è un obiettivo asintotico.',
    'Verifica finale della qualità: accuratezza fattuale, coerenza del linguaggio, formato RAG corretto, assenza di duplicati, contraddizioni o informazioni obsolete.',
    'Dopo la validazione qualità, gli scenari di vendita, le user journey e le sezioni "Come funziona" di ogni feature vengono aggiornati per riflettere la nuova conoscenza integrata. Il report finale mostra come la KB evoluta cambia concretamente l\'esperienza del Sales Coach.',
    'Il ciclo riparte. Ogni iterazione arricchisce la KB, riduce le lacune e migliora la copertura delle feature. La conoscenza converge verso la completezza in modo incrementale.',
  ];

  const NSTEPS = steps.length;
  const ANG = 360 / NSTEPS;

  const positions = steps.map((_, i) => {
    const a = toRad(-90 + i * ANG);
    return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
  });

  const arrows = positions.map((p, i) => {
    const next = positions[(i + 1) % NSTEPS];
    const dx = next.x - p.x;
    const dy = next.y - p.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    const nx = dx / len;
    const ny = dy / len;
    const start = { x: p.x + nx * (NR + 3), y: p.y + ny * (NR + 3) };
    const end   = { x: next.x - nx * (NR + 7), y: next.y - ny * (NR + 7) };
    const ma = toRad(-90 + i * ANG + ANG / 2);
    const ctrl = { x: CX + (R + 24) * Math.cos(ma), y: CY + (R + 24) * Math.sin(ma) };
    return { start, end, ctrl, color: steps[i].color };
  });

  const anchor = (lx) => lx > CX + 15 ? 'start' : lx < CX - 15 ? 'end' : 'middle';

  const statCards = [
    { label: 'File RAG totali',       value: s.total_files,                         color: '#10b981' },
    { label: 'Chars elaborati',       value: `${(s.total_chars/1e6).toFixed(1)}M`,  color: '#3b82f6' },
    { label: 'Feature analizzate',    value: s.total_features,                      color: '#8b5cf6' },
    { label: 'Readiness KB',          value: `${s.readiness_pct}%`,                 color: '#6366f1' },
    { label: 'Fix QA applicati',      value: s.qa_files_fixed,                      color: '#f59e0b' },
    { label: 'Round contrarian',      value: `${s.contrarian_rounds}+`,             color: '#ef4444' },
    { label: 'Iterazioni completate', value: s.iterations,                          color: '#ec4899' },
    { label: 'Gap Business Critic',    value: s.critical_issues,                     color: '#e53e3e' },
  ];

  return (
    <div className="ke-dashboard-wrap">
      <div className="ke-back-btn" onClick={() => nav('/')}>← Torna alla dashboard</div>

      <div style={{ paddingBottom: 16 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Approccio Progettuale</h2>
        <p style={{ fontSize: 12, color: 'var(--app-text-muted)', maxWidth: 640, lineHeight: 1.6 }}>
          Come costruiamo e aggiorniamo la knowledge base RAG dell'AI Sales Coach: un processo iterativo in 10 fasi
          che parte dai materiali Logotel, li arricchisce con ricerca esterna, li trasforma in documenti strutturati,
          li anonimizza da riferimenti a clienti specifici, li valida attraverso analisi contrarian e QA, aggiorna scenari e report UX, per poi ricominciare.
        </p>
      </div>

      {/* CIRCULAR SVG FLOW */}
      <div className="ke-section ke-indigo" style={{ borderTopColor: 'var(--app-ai-accent)', padding: '20px 24px' }}>
        <h3><span className="ke-icon">🔄</span> Flusso Circolare di Costruzione KB</h3>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
          <svg viewBox="0 0 620 620" style={{ width: '100%', maxWidth: 620, display: 'block' }}>
            <defs>
              <marker id="arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
              </marker>
              {steps.map((step, i) => (
                <radialGradient key={i} id={`g${i}`} cx="40%" cy="40%" r="60%">
                  <stop offset="0%" stopColor={step.color} stopOpacity="1" />
                  <stop offset="100%" stopColor={step.color} stopOpacity="0.65" />
                </radialGradient>
              ))}
            </defs>

            {/* Dashed track circle */}
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="#2d3748" strokeWidth="1.5" strokeDasharray="6 9" />

            {/* Arrows */}
            {arrows.map((a, i) => (
              <path
                key={i}
                d={`M ${a.start.x.toFixed(1)} ${a.start.y.toFixed(1)} Q ${a.ctrl.x.toFixed(1)} ${a.ctrl.y.toFixed(1)} ${a.end.x.toFixed(1)} ${a.end.y.toFixed(1)}`}
                fill="none"
                stroke={a.color}
                strokeWidth="1.8"
                strokeOpacity="0.55"
                markerEnd="url(#arr)"
              />
            ))}

            {/* Node circles */}
            {steps.map((step, i) => {
              const { x, y } = positions[i];
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={NR + 4} fill={step.color} opacity="0.12" />
                  <circle cx={x} cy={y} r={NR} fill={`url(#g${i})`} />
                  <text x={x} y={y - 5} textAnchor="middle" dominantBaseline="middle" fontSize="15" fill="white">{step.icon}</text>
                  <text x={x} y={y + 13} textAnchor="middle" fill="white" fontSize="10" fontWeight="700">{i + 1}</text>
                </g>
              );
            })}

            {/* Labels */}
            {steps.map((step, i) => {
              const a = toRad(-90 + i * ANG);
              const lx = CX + LR * Math.cos(a);
              const ly = CY + LR * Math.sin(a);
              const anc = anchor(lx);
              const lineH = 13;
              const totalH = step.label.length * lineH;
              const yStart = ly - totalH / 2;
              return (
                <g key={i}>
                  {step.label.map((line, j) => (
                    <text key={j} x={lx} y={yStart + j * lineH} textAnchor={anc} fill="#e2e8f0" fontSize="10.5" fontWeight="500">{line}</text>
                  ))}
                  <text x={lx} y={yStart + step.label.length * lineH + 3} textAnchor={anc} fill={step.color} fontSize="9" fontWeight="700">{step.stat}</text>
                </g>
              );
            })}

            {/* Center stats */}
            <circle cx={CX} cy={CY} r={92} fill="#181818" stroke="#1e293b" strokeWidth="1.5" />
            <text x={CX} y={CY - 36} textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600" letterSpacing="2">AI SALES COACH</text>
            <text x={CX} y={CY - 14} textAnchor="middle" fill="#e2e8f0" fontSize="28" fontWeight="800">{s.total_files}</text>
            <text x={CX} y={CY + 6}  textAnchor="middle" fill="#64748b" fontSize="9">file RAG</text>
            <line x1={CX - 40} y1={CY + 16} x2={CX + 40} y2={CY + 16} stroke="#1e293b" strokeWidth="1" />
            <text x={CX} y={CY + 32} textAnchor="middle" fill="#e2e8f0" fontSize="20" fontWeight="700">{(s.total_chars/1e6).toFixed(1)}M</text>
            <text x={CX} y={CY + 48} textAnchor="middle" fill="#64748b" fontSize="9">caratteri elaborati</text>
            <text x={CX} y={CY + 66} textAnchor="middle" fill="#6366f1" fontSize="12" fontWeight="700">{s.total_features} feature · {s.readiness_pct}%</text>
          </svg>
        </div>
      </div>

      {/* STATS CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 10, margin: '16px 0' }}>
        {statCards.map((c, i) => (
          <div key={i} style={{ background: 'var(--brand-ink-deep)', border: `1px solid ${c.color}33`, borderTop: `3px solid ${c.color}`, borderRadius: 8, padding: '12px 14px' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: c.color, lineHeight: 1 }}>{c.value}</div>
            <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* PHASE DESCRIPTIONS */}
      <div className="ke-section ke-teal" style={{ borderTopColor: 'var(--brand)' }}>
        <h3><span className="ke-icon">📋</span> Dettaglio delle 10 fasi</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: 10, marginTop: 10 }}>
          {steps.map((step, i) => (
            <div key={i} style={{ background: 'var(--brand-ink-deep)', borderRadius: 8, padding: '12px 14px', borderLeft: `3px solid ${step.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 14 }}>{step.icon}</span>
                <span style={{ background: step.color, color: 'white', fontSize: 9, fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>
                  FASE {i + 1}
                </span>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0' }}>{step.label.join(' ')}</span>
              </div>
              <p style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.55, margin: 0 }}>{phaseDescs[i]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
