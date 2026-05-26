import { useNavigate } from 'react-router-dom';

const WILL_SELL_ITEMS = [
  {
    name: 'Selling Circle',
    desc: 'Modello circolare delle fasi della vendita. Fondamento strutturale del roleplay AI: il buyer AI naviga le fasi e il coach annota in tempo reale.',
    file: '01_selling_circle_model.md',
    phaseLabel: 'Framework', phaseColor: 'var(--app-ai-accent)',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring'],
  },
  {
    name: 'Tassonomia Domande',
    desc: 'Classificazione delle domande di vendita (aperte, chiuse, riflessive, ecc.). Valuta la qualità dell\'esplorazione bisogni durante il roleplay.',
    file: '02_tassonomia_domande.md',
    phaseLabel: 'Esplorazione', phaseColor: '#1A3A6B',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring'],
  },
  {
    name: 'Framework CVB',
    desc: 'Tecnica Caratteristiche–Vantaggi–Benefici per la presentazione offerta. Il coach valuta se il seller costruisce CVB coerenti con i bisogni emersi.',
    file: '03_framework_cvb.md',
    phaseLabel: 'Presentazione', phaseColor: '#E85D2A',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring'],
  },
  {
    name: 'Obiezioni ACT',
    desc: 'Modello ACT per la gestione delle obiezioni. Il buyer AI usa questo schema per alzare obiezioni realistiche; il coach valuta la gestione del seller.',
    file: '04_obiezioni_act.md',
    phaseLabel: 'Obiezioni', phaseColor: '#A02B93',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring'],
  },
  {
    name: 'Approccio',
    desc: 'Prima fase del Selling Circle: accoglienza e creazione della relazione. Il coach valuta i primi turni di conversazione e la qualità dell\'apertura.',
    file: '05_approccio.md',
    phaseLabel: 'Approccio', phaseColor: '#0F9ED5',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring'],
  },
  {
    name: 'Chiusura',
    desc: 'Quinta fase del Selling Circle: tecniche di chiusura fluida e creazione della fiducia decisionale. Valuta la capacità di portare a termine la trattativa.',
    file: '06_chiusura.md',
    phaseLabel: 'Chiusura', phaseColor: '#196B24',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring'],
  },
  {
    name: 'Servizio & Ingaggio',
    desc: 'Leve di servizio ed ingaggio post-vendita. Il coach verifica se il seller crea valore relazionale o si limita a presentare prodotti.',
    file: '07_servizio_ingaggio.md',
    phaseLabel: 'Servizio', phaseColor: '#7C3AED',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring', 'Micropodcast'],
  },
  {
    name: 'Enel KAM — Metodologia Enterprise',
    desc: 'Ciclo di vendita KAM B2B enterprise: acquisizione in 5 fasi, gestione portafoglio clienti, 4 Buyer Strategic Selling, ascolto attivo a 7 tecniche, self coaching con 8 fattori chiave.',
    file: '10_metodologia_b2b_enterprise_kam.md',
    phaseLabel: 'KAM Enterprise', phaseColor: '#00897B',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Metodologia'],
  },
  {
    name: 'CGM Hunters — Metodologia Prospecting',
    desc: 'Framework farmer-to-hunter: mappa del cambiamento, Livelli Logici Dilts, EEV (Efficienza×Efficacia×Velocità), 4 barriere al servizio, comunicazione UP, tecnica ingaggio "Lo sa che...?".',
    file: '11_metodologia_b2b_hunting_prospecting.md',
    phaseLabel: 'Hunting B2B', phaseColor: '#E65100',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Prospecting'],
  },
  {
    name: 'Selling Circle LxL — Avanzato',
    desc: '16 sezioni nuove dal training interno Logotel: Customer Centricity, Dilts Levels, convinzioni limitanti/potenzianti, Permission Marketing, Skill Mix 14 competenze, fase 0 "Preparare l\'incontro".',
    file: '12_selling_circle_lxl_advanced.md',
    phaseLabel: 'Framework+', phaseColor: 'var(--app-ai-accent)',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Mindset'],
  },
  {
    name: 'Sales Academy Level UP — Mod 1',
    desc: 'Fondamenti vendita B2B: modello EEV, Self Sales Management (vasca), Lead Management push/pull, Permission Marketing/MOT, seminare-coltivare-raccogliere.',
    file: '13_metodologia_b2b_sales_management.md',
    phaseLabel: 'Strategia', phaseColor: '#1565C0',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Pipeline'],
  },
  {
    name: 'Sales Academy Level UP — Mod 2',
    desc: 'Vendita avanzata: tecnica UP (gratificazione emotiva cross-fase), imbuto questioning, 6 ruoli vendita evoluti, CVB applicato con esempi prodotto, chiusura come servizio.',
    file: '14_metodologia_vendita_consulenziale.md',
    phaseLabel: 'Avanzato', phaseColor: '#AD1457',
    featureId: '01_roleplay',
    features: ['Roleplay', 'Scoring'],
  },
];

const CLIENT_ITEMS = [
  {
    name: "L'Erbolario",
    project: 'Stile di Vendita L\'Erbolario',
    desc: 'Ciclo di vendita retail cosmesi naturale: accoglienza, scoperta bisogni pelle, piramide olfattiva, touche profumata, ingaggio olfattivo, confezione regalo.',
    file: '01_scenari_b2c_retail_part2_cosmesi_infanzia.md',
    sector: 'Retail cosmesi naturale',
    saleType: 'B2C',
    featureId: '07_simulazione',
    features: ['Scenari', 'Roleplay'],
    feedsFeatures: ['F01', 'F02', 'F07', 'F13'],
  },
  {
    name: 'MAX&Co',
    project: 'Stile di Vendita MAX&Co',
    desc: 'Fashion retail premium: camerino management, look creation, styling, wow experience, GenY/GenZ tips, post-vendita digitale.',
    file: '01_scenari_b2c_retail_part3_moda.md',
    sector: 'Fashion retail premium',
    saleType: 'B2C',
    featureId: '07_simulazione',
    features: ['Scenari', 'Roleplay'],
    feedsFeatures: ['F01', 'F02', 'F07', 'F13'],
  },
  {
    name: 'Enel — Punto Enel',
    project: 'Stile di Vendita Punto Enel',
    desc: 'Service retail energia: gestione sala attesa, evoluzione commerciale da gestionale a vendita, effetto campanello, cross-selling utilities.',
    file: '03_scenari_b2c_service_retail_energy.md',
    sector: 'Energy retail',
    saleType: 'B2C',
    featureId: '07_simulazione',
    features: ['Scenari', 'Roleplay'],
    feedsFeatures: ['F01', 'F02', 'F07', 'F13'],
  },
  {
    name: 'Chicco',
    project: 'Stile di Vendita Chicco',
    desc: 'Baby care retail: buyer personas neo-mamma/nonni, bambini in negozio, multi-specialismo prodotto, consulenza di prodotto specialistica.',
    file: '01_scenari_b2c_retail_part2_cosmesi_infanzia.md',
    sector: 'Baby care retail',
    saleType: 'B2C',
    featureId: '07_simulazione',
    features: ['Scenari', 'Roleplay'],
    feedsFeatures: ['F01', 'F02', 'F07', 'F13'],
  },
  {
    name: 'Enel Energia — KAM Enterprise',
    project: 'Key Account Management Enel',
    desc: 'Ciclo acquisizione B2B 5 fasi, 4 buyer Strategic Selling, self coaching con 8 fattori, ascolto attivo 7 sotto-tecniche.',
    file: '07_scenari_b2b_enterprise_kam.md',
    sector: 'Energy B2B enterprise',
    saleType: 'B2B',
    featureId: '07_simulazione',
    features: ['Scenari', 'Roleplay', 'Metodologia'],
    feedsFeatures: ['F01', 'F02', 'F07', 'F13', 'F17'],
  },
  {
    name: 'Città del Sole',
    project: 'Palestra di Vendita Città del Sole',
    desc: '6 buyer personas (Deciso, Indeciso, Positivo, Negativo, Classico, Eccentrico), 7 tecniche di chiusura, "Lo sa che...?", cross-selling feste.',
    file: '08_scenari_b2c_retail_giocattoli.md',
    sector: 'Giocattoli educativi retail',
    saleType: 'B2C',
    featureId: '07_simulazione',
    features: ['Scenari', 'Roleplay'],
    feedsFeatures: ['F01', 'F02', 'F07'],
  },
  {
    name: 'CGM — Sales Hunters',
    project: 'Sales Hunters CGM Healthcare',
    desc: 'Framework farmer-to-hunter, 3 buyer personas (farmacista, medico, dentista), tecnica RING, piattaforma vendita 3 assi.',
    file: '10_scenari_b2b_healthcare_it_hunting.md',
    sector: 'Healthcare IT / SMB',
    saleType: 'B2B',
    featureId: '07_simulazione',
    features: ['Scenari', 'Roleplay', 'Prospecting'],
    feedsFeatures: ['F01', 'F02', 'F07', 'F08'],
  },
  {
    name: 'TeamSystem — Sales Academy Level UP',
    project: 'Sales Academy Logotel per TeamSystem',
    desc: 'Cold call B2B, email di ingaggio, lead management push/pull, modello EEV, tecnica UP, imbuto questioning.',
    file: '12_framework_b2b_primo_contatto_lead.md',
    sector: 'IT Solutions B2B',
    saleType: 'B2B',
    featureId: '07_simulazione',
    features: ['Scenari', 'Pre-trattativa'],
    feedsFeatures: ['F01', 'F02', 'F07', 'F08'],
  },
];

const EXTERNAL_BOOKS = [
  { title: 'SPIN Selling', author: 'Rackham', features: ['F01', 'F02', 'F07'], type: 'book', color: '#3b82f6' },
  { title: 'The Challenger Sale', author: 'Dixon & Adamson', features: ['F01', 'F02'], type: 'book', color: '#3b82f6' },
  { title: 'Gap Selling', author: 'Keenan', features: ['F01', 'F07'], type: 'book', color: '#3b82f6' },
  { title: 'The JOLT Effect', author: 'Dixon & McKenna', features: ['F01', 'F02'], type: 'book', color: '#3b82f6' },
  { title: 'Sales EQ', author: 'Jeb Blount', features: ['F01', 'F14'], type: 'book', color: '#3b82f6' },
  { title: 'The Science of Selling', author: 'Hoffeld', features: ['F01', 'F02', 'F14'], type: 'book', color: '#3b82f6' },
  { title: 'Question Based Selling', author: 'Freese', features: ['F01', 'F02'], type: 'book', color: '#3b82f6' },
  { title: 'Strategic Selling', author: 'Miller & Heiman', features: ['F01', 'F13'], type: 'book', color: '#3b82f6' },
  { title: 'Cracking the Sales Mgmt Code', author: 'Jordan & Vazzana', features: ['F08', 'F15', 'F17'], type: 'book', color: '#3b82f6' },
  { title: 'Psychology of Selling', author: 'Brian Tracy', features: ['F12'], type: 'book', color: '#3b82f6' },
  { title: 'Actionable Gamification', author: 'Yu-kai Chou', features: ['F04', 'F12'], type: 'book', color: '#3b82f6' },
  { title: 'Motivational Interviewing', author: 'Miller & Rollnick', features: ['F03', 'F14'], type: 'book', color: '#3b82f6' },
  { title: 'Self-Determination Theory', author: 'Deci & Ryan', features: ['F05'], type: 'book', color: '#3b82f6' },
  { title: 'Coaching Sales Performance', author: 'CSO Insights', features: ['F15'], type: 'paper', color: '#8b5cf6' },
  { title: 'AutoRubric Framework', author: 'Research paper', features: ['F02'], type: 'paper', color: '#8b5cf6' },
  { title: 'LLMs-as-Judges Survey', author: 'Research paper', features: ['F02', 'F17'], type: 'paper', color: '#8b5cf6' },
  { title: 'ESCI EQ Assessment Guide', author: 'Hay Group', features: ['F14', 'F17'], type: 'paper', color: '#8b5cf6' },
  { title: 'Adaptive Assessment Convergence', author: 'Research paper', features: ['F17'], type: 'paper', color: '#8b5cf6' },
  { title: 'MEDDICC B2B Scenarios', author: 'Research paper', features: ['F07'], type: 'paper', color: '#8b5cf6' },
  { title: 'Gong Objection Handling', author: 'Research paper', features: ['F07'], type: 'paper', color: '#8b5cf6' },
  { title: 'The Hero and the Outlaw', author: 'Mark & Pearson', features: ['F18'], type: 'book', color: '#3b82f6' },
  { title: 'Energizing the Reseller\'s Sales Force', author: 'Hughes & Ahearne', features: ['F18'], type: 'paper', color: '#8b5cf6' },
  { title: 'Brand Portfolio Strategy & Firm Performance', author: 'Morgan & Rego', features: ['F18'], type: 'paper', color: '#8b5cf6' },
  { title: 'Internal Branding Process', author: 'Punjaisri & Wilson', features: ['F18'], type: 'paper', color: '#8b5cf6' },
];

const DEPENDENCY_TREE = [
  { feature: 'F01', name: 'Roleplay AI', sources: { logotel: ['Selling Circle', 'CVB', 'A.C.T.', 'Enel KAM', 'CGM Hunters', 'Sales Academy'], books: ['SPIN', 'Challenger', 'Gap Selling', 'JOLT', 'Sales EQ', 'Hoffeld', 'QBS', 'Strategic Selling'] } },
  { feature: 'F02', name: 'Scoring', sources: { logotel: ['Selling Circle', '5 fasi WILL SELL'], books: ['Challenger', 'JOLT', 'QBS', 'Hoffeld'], papers: ['AutoRubric', 'LLMs-as-Judges', 'Grading Scale'] } },
  { feature: 'F07', name: 'Simulazione', sources: { logotel: ['Erbolario', 'MAX&Co', 'Chicco', 'Enel', 'Città del Sole', 'CGM', 'TeamSystem'], books: ['Gap Selling', 'SPIN'], papers: ['MEDDICC', 'Gong', 'Multi-stakeholder'] } },
  { feature: 'F14', name: 'Emotiva', sources: { logotel: ['Servizio & Ingaggio'], books: ['Sales EQ', 'Hoffeld', 'Motivational Interviewing'], papers: ['ESCI EQ'] } },
  { feature: 'F12', name: 'Certificazione', sources: { logotel: ['Selling Circle levels'], books: ['Actionable Gamification', 'Psychology of Selling'] } },
  { feature: 'F13', name: 'Segmentazione', sources: { logotel: ['4 progetti B2C', 'Enel KAM'], books: ['Strategic Selling'], papers: ['CSO Insights'] } },
  { feature: 'F17', name: 'Assessment', sources: { logotel: ['Selling Circle 5 dimensioni'], books: ['Cracking Sales Mgmt'], papers: ['ESCI EQ', 'Adaptive Assessment', 'LLMs-as-Judges'] } },
  { feature: 'F15', name: 'Dashboard Mgr', sources: { logotel: ['KPI WILL SELL'], books: ['Cracking Sales Mgmt'], papers: ['CSO Insights', 'Coaching Frequency'] } },
  { feature: 'F08', name: 'Pianificazione', sources: { logotel: ['Selling Circle → settimana'], books: ['Cracking Sales Mgmt'] } },
  { feature: 'F18', name: 'Brand Identity', sources: { logotel: ['BSIP 7 dimensioni', 'BAS scoring'], books: ['Hero & Outlaw'], papers: ['Hughes & Ahearne', 'Morgan & Rego', 'Punjaisri & Wilson'] } },
];

const USER_JOURNEYS = [
  {
    title: 'Marco — Venditore B2B, primo giorno',
    icon: '👤',
    color: '#6366f1',
    steps: [
      'Marco apre la piattaforma per la prima volta',
      'F17 (Assessment): mini-roleplay diagnostico di 10 min — il sistema OSSERVA il suo comportamento senza questionari',
      'Il coach confronta comportamento osservato vs autovalutazione: Marco si sopravvaluta sull\'Approccio (62 vs "alto")',
      'F08 (Pianificazione): il Morning Brief gli propone 3 deal aperti e obiettivi comportamentali per la settimana',
      'F01 (Roleplay): primo roleplay su Approccio con buyer AI che reagisce secondo Sales EQ + SPIN patterns',
      'F02 (Scoring): feedback in tempo reale sulla qualità delle domande e l\'uso del CVB, con rubrica WILL SELL a 5 dimensioni',
      'F03 (Coach): il coach provocatorio lo sfida: "Hai parlato per il 70% del tempo — cosa avresti potuto chiedere invece?"',
    ],
  },
  {
    title: 'Sara — Manager di team, analisi settimanale',
    icon: '📊',
    color: '#10b981',
    steps: [
      'Sara apre la dashboard manager il lunedì mattina',
      'F15 (Dashboard): vista aggregata del team — chi si è allenato, chi no, su quali fasi',
      'F09 (Benchmark): i KPI del team confrontati con il benchmark di settore (stile Garmin)',
      'F16 (Doppia vista): Sara vede lo stesso roleplay dal punto di vista del seller e dal punto di vista del coach',
      'F11 (Visualizzazione): mappa mentale delle competenze del team — 2 seller deboli su Obiezioni, 1 forte su Chiusura',
      'Sara assegna roleplay mirati: per i 2 deboli su Obiezioni, scenari con buyer resistenti (da Gap Selling + JOLT)',
      'F06 (Micropodcast): genera un podcast di 5 min per il team sulla tecnica A.C.T., basato sui pattern emersi',
    ],
  },
  {
    title: 'Luca — Venditore esperto, preparazione deal',
    icon: '🎯',
    color: '#f59e0b',
    steps: [
      'Luca ha un incontro con il CTO di un\'azienda bancaria domani',
      'F07 (Simulazione): scenario B2B Banking con buyer persona "Head of Compliance" — DORA, data residency, certificazioni',
      'F13 (Segmentazione): il sistema adatta le obiezioni al settore banking (da Cracking Sales Mgmt + Strategic Selling)',
      'F14 (Emotiva): il buyer AI modula lo stress emotivo — il CTO è frustrato da un precedente vendor, tono freddo',
      'F01 (Roleplay): Luca pratica 3 volte, migliorando la gestione dell\'obiezione "Il nostro IT ha 18 mesi di coda"',
      'F02 (Scoring): dal 58 al 79 sulla fase Obiezioni in 3 tentativi — il coach evidenzia il miglioramento',
      'F04 (Offerta formazione): il sistema suggerisce un approfondimento su Strategic Selling cap. Blue Sheet per la preparazione',
    ],
  },
];

export default function LogotelPage({ data }) {
  const nav = useNavigate();

  const featureStats = (featureId) => {
    const f = data.features.find(x => x.id === featureId);
    if (!f) return null;
    return { fileCount: f.file_count, chars: f.total_chars, name: f.name };
  };

  const willSellStats = featureStats('01_roleplay');
  const simStats = featureStats('07_simulazione');
  const s = data.stats;

  return (
    <div className="ke-dashboard-wrap">
      <div className="ke-back-btn" onClick={() => nav('/')}>← Torna alla dashboard</div>

      {/* Page header */}
      <div style={{ background: 'var(--app-text)', color: 'white', borderRadius: 10, padding: '20px 28px', marginBottom: 16 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Conoscenza AI Sales Coach</h2>
        <p style={{ fontSize: 12, opacity: 0.7, lineHeight: 1.6 }}>
          La knowledge base che alimenta il coach AI: metodologia WILL SELL di Logotel, scenari da {CLIENT_ITEMS.length} progetti cliente,
          {' '}{EXTERNAL_BOOKS.filter(b => b.type === 'book').length} libri e {EXTERNAL_BOOKS.filter(b => b.type === 'paper').length} paper accademici.
          Tutto ricombinato per rafforzare {s.total_features} feature.
        </p>
      </div>

      {/* ── SEZIONE 1: WILL SELL Core ── */}
      <div className="ke-section ke-indigo" style={{ borderTopColor: 'var(--app-ai-accent)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span><span className="ke-icon">◎</span> Metodologia WILL SELL</span>
          {willSellStats && (
            <span onClick={() => nav('/feature/01_roleplay')} style={{ fontSize: 11, fontWeight: 600, color: 'var(--app-ai-accent)', background: '#e8eaf6', padding: '3px 10px', borderRadius: 12, cursor: 'pointer' }}>
              → F01 Roleplay · {willSellStats.fileCount} file · {(willSellStats.chars / 1000).toFixed(0)}K chars
            </span>
          )}
        </h3>
        <div className="ke-dashboard" style={{ marginTop: 10 }}>
          {WILL_SELL_ITEMS.map((item, i) => (
            <div key={i} className="ke-feature-card" style={{ borderLeftColor: item.phaseColor, cursor: 'default' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: 'white', background: item.phaseColor, padding: '2px 8px', borderRadius: 10 }}>{item.phaseLabel}</span>
                <span className="ke-tag" style={{ cursor: 'pointer' }} onClick={() => nav(`/feature/${item.featureId}`)}>{item.featureId}</span>
              </div>
              <h3 style={{ fontSize: 14, margin: '4px 0 6px' }}>{item.name}</h3>
              <p style={{ fontSize: 12, color: 'var(--app-text-muted)', lineHeight: 1.5, marginBottom: 8 }}>{item.desc}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <code style={{ fontSize: 10, background: '#f0f2f5', padding: '2px 6px', borderRadius: 4, color: 'var(--app-ai-accent)', flexShrink: 0 }}>{item.file}</code>
                <div style={{ display: 'flex', gap: 4, marginLeft: 'auto' }}>
                  {item.features.map((f, j) => <span key={j} className="ke-tag ke-tag-green">{f}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SEZIONE 2: Clienti e Progetti ── */}
      <div className="ke-section ke-orange" style={{ borderTopColor: 'var(--app-warning)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span><span className="ke-icon">◈</span> Clienti e Progetti Logotel</span>
          {simStats && (
            <span onClick={() => nav('/feature/07_simulazione')} style={{ fontSize: 11, fontWeight: 600, color: 'var(--app-warning)', background: '#fff3e0', padding: '3px 10px', borderRadius: 12, cursor: 'pointer' }}>
              → F07 Simulazione · {simStats.fileCount} file · {(simStats.chars / 1000).toFixed(0)}K chars
            </span>
          )}
        </h3>
        <p style={{ fontSize: 11, color: 'var(--app-text-muted)', marginBottom: 12, lineHeight: 1.5 }}>
          Scenari estratti da progetti Logotel reali, anonimizzati nella KB RAG per generalizzazione. I nomi originali sono qui per tracciabilità.
        </p>
        <div className="ke-dashboard" style={{ marginTop: 10 }}>
          {CLIENT_ITEMS.map((item, i) => (
            <div key={i} className="ke-feature-card" style={{ borderLeftColor: item.saleType === 'B2B' ? 'var(--app-ai-accent)' : 'var(--app-warning)', cursor: 'default' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10, background: item.saleType === 'B2B' ? 'var(--app-ai-accent)' : 'var(--app-warning)', color: 'white' }}>{item.saleType}</span>
                <span style={{ fontSize: 11, color: 'var(--app-text-muted)' }}>{item.sector}</span>
              </div>
              <h3 style={{ fontSize: 14, margin: '4px 0 2px' }}>{item.name}</h3>
              <p style={{ fontSize: 10, color: 'var(--app-ai-accent)', fontStyle: 'italic', margin: '0 0 6px' }}>{item.project}</p>
              <p style={{ fontSize: 12, color: 'var(--app-text-muted)', lineHeight: 1.5, marginBottom: 8 }}>{item.desc}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  {item.feedsFeatures.map((f, j) => (
                    <span key={j} onClick={() => nav(`/feature/${f.replace('F','')}`)} style={{ fontSize: 9, fontWeight: 700, color: 'var(--app-ai-accent)', background: '#e8eaf6', padding: '2px 6px', borderRadius: 8, cursor: 'pointer' }}>{f}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 4, marginLeft: 'auto' }}>
                  {item.features.map((f, j) => <span key={j} className="ke-tag ke-tag-orange">{f}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SEZIONE 3: Libri e Paper esterni ── */}
      <div className="ke-section" style={{ borderTopColor: '#3b82f6' }}>
        <h3><span className="ke-icon">📚</span> Libri e Paper Accademici</h3>
        <p style={{ fontSize: 11, color: 'var(--app-text-muted)', marginBottom: 12, lineHeight: 1.5 }}>
          Fonti esterne integrate nella KB per arricchire la metodologia Logotel con ricerca scientifica e best practice globali.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 8 }}>
          {EXTERNAL_BOOKS.map((b, i) => (
            <div key={i} style={{ background: 'var(--brand-ink-deep)', borderRadius: 8, padding: '10px 14px', borderLeft: `3px solid ${b.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: 'white', background: b.color, padding: '2px 8px', borderRadius: 10 }}>
                  {b.type === 'book' ? 'Libro' : 'Paper'}
                </span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', marginBottom: 2 }}>{b.title}</div>
              <div style={{ fontSize: 10, color: '#94a3b8', marginBottom: 6 }}>{b.author}</div>
              <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                {b.features.map((f, j) => (
                  <span key={j} onClick={() => nav(`/feature/${f.replace('F','').padStart(2,'0')}`)} style={{ fontSize: 9, fontWeight: 700, color: b.color, background: `${b.color}22`, padding: '2px 6px', borderRadius: 8, cursor: 'pointer' }}>{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SEZIONE 4: Mappa delle dipendenze ── */}
      <div className="ke-section" style={{ borderTopColor: '#14b8a6' }}>
        <h3><span className="ke-icon">🌳</span> Mappa delle Dipendenze — Come le fonti alimentano le feature</h3>
        <p style={{ fontSize: 11, color: 'var(--app-text-muted)', marginBottom: 12, lineHeight: 1.5 }}>
          Ogni feature del coach AI è costruita combinando metodologia Logotel, progetti cliente, libri e paper. Questa mappa mostra l'alberatura delle dipendenze.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DEPENDENCY_TREE.map((node, i) => (
            <div key={i} style={{ background: 'var(--brand-ink-deep)', borderRadius: 8, padding: '12px 16px', borderLeft: '3px solid #14b8a6' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span onClick={() => nav(`/feature/${node.feature.replace('F','').padStart(2,'0')}`)} style={{ fontSize: 12, fontWeight: 700, color: '#14b8a6', cursor: 'pointer' }}>{node.feature}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{node.name}</span>
              </div>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 11, lineHeight: 1.8 }}>
                {node.sources.logotel && (
                  <div>
                    <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: 10 }}>LOGOTEL</span>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 2 }}>
                      {node.sources.logotel.map((s, j) => <span key={j} style={{ fontSize: 9, color: '#fbbf24', background: '#78350f33', padding: '1px 6px', borderRadius: 6 }}>{s}</span>)}
                    </div>
                  </div>
                )}
                {node.sources.books && (
                  <div>
                    <span style={{ color: '#3b82f6', fontWeight: 700, fontSize: 10 }}>LIBRI</span>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 2 }}>
                      {node.sources.books.map((s, j) => <span key={j} style={{ fontSize: 9, color: '#60a5fa', background: '#1e3a5f33', padding: '1px 6px', borderRadius: 6 }}>{s}</span>)}
                    </div>
                  </div>
                )}
                {node.sources.papers && (
                  <div>
                    <span style={{ color: '#8b5cf6', fontWeight: 700, fontSize: 10 }}>PAPER</span>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 2 }}>
                      {node.sources.papers.map((s, j) => <span key={j} style={{ fontSize: 9, color: '#a78bfa', background: '#4c1d9533', padding: '1px 6px', borderRadius: 6 }}>{s}</span>)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SEZIONE 5: Come questa conoscenza fa funzionare il coach ── */}
      <div className="ke-section" style={{ borderTopColor: '#ec4899' }}>
        <h3><span className="ke-icon">🧠</span> Come questa conoscenza fa funzionare il coach</h3>
        <div style={{ background: 'var(--brand-ink-deep)', borderRadius: 8, padding: '16px 20px', marginBottom: 16, lineHeight: 1.7 }}>
          <p style={{ fontSize: 12, color: '#e2e8f0', marginBottom: 12 }}>
            Il coach AI non è un chatbot generico: è un sistema RAG multi-agente che usa la knowledge base per generare
            esperienze di vendita personalizzate. Ogni interazione attinge da più fonti contemporaneamente:
          </p>
          <ul style={{ fontSize: 12, color: '#94a3b8', paddingLeft: 20, margin: 0 }}>
            <li style={{ marginBottom: 6 }}><strong style={{ color: '#e2e8f0' }}>Buyer AI</strong> — costruito su pattern reali (SPIN, Challenger, Gap Selling, Sales EQ) per reagire come un vero decisore</li>
            <li style={{ marginBottom: 6 }}><strong style={{ color: '#e2e8f0' }}>Scoring in tempo reale</strong> — rubrica a 5 dimensioni WILL SELL calibrata con AutoRubric e LLMs-as-Judges</li>
            <li style={{ marginBottom: 6 }}><strong style={{ color: '#e2e8f0' }}>Scenari settoriali</strong> — obiezioni, buyer personas e dinamiche specifiche per settore (banking, energy, healthcare, retail)</li>
            <li style={{ marginBottom: 6 }}><strong style={{ color: '#e2e8f0' }}>Coach provocatorio</strong> — interventi basati su Motivational Interviewing e psicologia della vendita</li>
            <li><strong style={{ color: '#e2e8f0' }}>Assessment adattivo</strong> — convergenza in 5-7 sessioni con CAT/IRT e Elo multi-dimensionale</li>
          </ul>
        </div>

        <h4 style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', marginBottom: 12 }}>User Journey — 3 esempi</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {USER_JOURNEYS.map((uj, i) => (
            <div key={i} style={{ background: 'var(--brand-ink-deep)', borderRadius: 8, padding: '14px 18px', borderLeft: `3px solid ${uj.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span style={{ fontSize: 18 }}>{uj.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>{uj.title}</span>
              </div>
              <ol style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.8, paddingLeft: 20, margin: 0 }}>
                {uj.steps.map((step, j) => (
                  <li key={j} style={{ marginBottom: 4 }}>{step}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
