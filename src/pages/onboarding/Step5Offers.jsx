import { useState } from 'react';
import { Chip, ChipRow } from '../../components/ui/Chip.jsx';
import Slider from '../../components/ui/Slider.jsx';
import AICard, { AISuggestion } from '../../components/ui/AICard.jsx';
import ModeToggle from '../../components/ui/ModeToggle.jsx';
import Icon from '../../components/ui/Icon.jsx';
import DevPanel, { DevSection, DataFlow } from '../../components/DevPanel.jsx';

export default function Step5Offers() {
  const [mode, setMode] = useState('upload');

  return (
    <div className="step-detail">
      <div className="mockup">
        <div className="mockup__head">
          <h2 className="mockup__title">A5 — Catalogo Offerte (AI-assisted)</h2>
          <span className="mockup__step-num">STEP 5 / 7</span>
        </div>
        <p className="mockup__desc">Per ogni offerta: CVB · personas target · guardrail commerciali · fasi critiche. L'AI evoca il metodo CVB sui dati caricati e propone una pre-compilazione che validi.</p>

        <ModeToggle
          options={[
            { value: 'upload', label: <><Icon name="book-open" size={14} strokeWidth={1.75} /> Upload catalogo</> },
            { value: 'manual', label: <><Icon name="pencil-line" size={14} strokeWidth={1.75} /> Inserimento manuale</> },
          ]}
          value={mode}
          onChange={setMode}
        />

        <div className="entity-list">
          <OfferCard iconName="zap" name="Linea EV Premium — modelli City &amp; Touring" meta="Auto elettriche premium · ticket €45-80k · ciclo medio 4-8 settimane" status="complete" selected />
          <OfferCard iconName="wrench" iconColor="warning" name="Service Plus — manutenzione e finanziamento" meta="After-sales pacchettizzato · ticket €200-2000/anno · ciclo breve" status="draft" />
          <OfferCard iconName="bus" iconColor="ai" name="Fleet Solution — vendita flotte aziendali" meta="B2B 50+ veicoli · ticket €500k-5M · ciclo 3-9 mesi" status="complete" />
          <div className="add-card">
            <Icon name="plus" size={18} strokeWidth={2} />
            <span>Aggiungi offerta (upload o manuale)</span>
          </div>
        </div>

        <div style={{ background: 'var(--brand-soft)', border: '1px solid var(--brand)', borderRadius: 16, padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div className="entity-icon-square" style={{ width: 44, height: 44 }}><Icon name="zap" size={22} strokeWidth={1.75} /></div>
            <div>
              <h3 style={{ fontSize: 16, textTransform: 'uppercase' }}>Linea EV Premium</h3>
              <div style={{ fontSize: 12, color: 'var(--app-text-muted)' }}>Componi l'offerta. L'AI ha pre-compilato CVB e personas target — valida o edita.</div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-label">Documento sorgente</div>
            <div className="dropzone dropzone--uploaded">
              <span className="dropzone__icon"><Icon name="file-text" size={26} strokeWidth={1.5} /></span>
              <div>
                <div className="dropzone__file-name">Listino_Linea_EV_Premium_2026.pdf</div>
                <div className="dropzone__file-meta">1.8 MB · CVB estratto via NLP</div>
              </div>
              <span className="dropzone__file-status"><Icon name="check" size={14} strokeWidth={2.5} style={{ marginRight: 4, verticalAlign: 'middle' }} />Analizzato</span>
            </div>
          </div>

          <div className="form-section">
            <div className="form-label" style={{ color: 'var(--app-ai-accent)' }}>
              <Icon name="sparkles" size={14} strokeWidth={2} />
              CVB — Caratteristiche, Vantaggi, Benefici (AI-assisted)
            </div>
            <p className="form-hint">L'AI ha applicato il metodo CVB ai dati del listino. Caratteristiche e Vantaggi sono oggettivi; i Benefici emergono dall'incrocio con le personas.</p>

            <AICard heading="Caratteristiche estratte (incontestabili)">
              <AISuggestion>Autonomia 520 km WLTP · ricarica 10-80% in 18 minuti</AISuggestion>
              <AISuggestion>Architettura 800V con HW-OTA aggiornabile · 3 anni di update inclusi</AISuggestion>
              <AISuggestion>Garanzia batteria 8 anni / 160.000 km · 70% capacità residua</AISuggestion>
            </AICard>

            <AICard heading="Vantaggi rationali derivati" onCta={() => {}}>
              <AISuggestion>Riduzione TCO ~32% su 5 anni vs equivalente ICE</AISuggestion>
              <AISuggestion>Zero ansia da autonomia per uso urbano + extraurbano fino a 400 km</AISuggestion>
              <AISuggestion>Veicolo "future-proof" grazie ad aggiornamenti software OTA</AISuggestion>
            </AICard>
          </div>

          <div className="form-section">
            <div className="form-label" style={{ color: 'var(--app-ai-accent)' }}>
              <Icon name="sparkles" size={14} strokeWidth={2} />
              Buyer personas target — Beneficio personalizzato (livello B di CVB)
            </div>
            <p className="form-hint">Pesca dalla libreria personas. Il <strong>Beneficio personalizzato</strong> è proposto dall'AI incrociando vantaggi con motivazioni della persona.</p>

            <table className="matrix-table">
              <thead>
                <tr>
                  <th style={{ textAlign: 'left' }}>Persona</th>
                  <th style={{ width: 60 }}>Target</th>
                  <th style={{ textAlign: 'left' }}>Beneficio personalizzato (AI)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="persona-name">CIO Automotive Enterprise</td>
                  <td><span className="check-toggle" /></td>
                  <td className="benefit-cell" style={{ fontStyle: 'italic' }}>Non target — la decisione EV non passa dall'IT</td>
                </tr>
                <tr>
                  <td className="persona-name">CMO Automotive</td>
                  <td><span className="check-toggle check-toggle--on" /></td>
                  <td className="benefit-cell">"Ridefinire la narrazione di lusso premium con coerenza ESG"<span className="benefit-edit"><Icon name="pencil" size={11} strokeWidth={2} style={{ verticalAlign: '-1px', marginRight: 3 }} />edit</span></td>
                </tr>
                <tr>
                  <td className="persona-name">Buyer flotte aziendali</td>
                  <td><span className="check-toggle check-toggle--on" /></td>
                  <td className="benefit-cell">"TCO prevedibile e governato per il piano flotta triennale"<span className="benefit-edit"><Icon name="pencil" size={11} strokeWidth={2} style={{ verticalAlign: '-1px', marginRight: 3 }} />edit</span></td>
                </tr>
                <tr>
                  <td className="persona-name">Direttore After-Sales</td>
                  <td><span className="check-toggle check-toggle--on" /></td>
                  <td className="benefit-cell">"Margine post-vendita protetto da meno interventi meccanici"<span className="benefit-edit"><Icon name="pencil" size={11} strokeWidth={2} style={{ verticalAlign: '-1px', marginRight: 3 }} />edit</span></td>
                </tr>
              </tbody>
            </table>
            <button className="ai-card__cta" style={{ marginTop: 10 }}>
              <Icon name="sparkles" size={14} strokeWidth={2} />
              Suggerisci nuove personas non in libreria
            </button>
          </div>

          <div className="form-section">
            <div className="form-label" style={{ color: 'var(--app-ai-accent)' }}>
              <Icon name="sparkles" size={14} strokeWidth={2} />
              Guardrail commerciali (specifici per quest'offerta)
            </div>
            <div className="form-grid-2">
              <div>
                <Slider label="Sconto massimo offerta" value="12%" percent={24} leftLabel="0%" rightLabel="cap aziendale: 25%" />
              </div>
              <div>
                <div className="form-label">Condizioni per concedere lo sconto</div>
                <input className="input" defaultValue="Solo per ordini ≥3 veicoli o contratti pluriennali" />
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <div className="form-label">Promozioni attive</div>
              <ChipRow>
                <Chip selected>Wallbox inclusa Q3 2026</Chip>
                <Chip selected>Tagliando 1° anno gratuito</Chip>
                <Chip asAdd>+ Aggiungi</Chip>
              </ChipRow>
            </div>
            <div style={{ marginTop: 12 }}>
              <div className="form-label">Priorità strategica di vendita per quest'offerta</div>
              <ChipRow>
                <Chip selected>Upsell pacchetto Touring</Chip>
                <Chip>Cross-sell Service Plus</Chip>
                <Chip>Difesa quota da CompetitorX</Chip>
              </ChipRow>
            </div>
          </div>

          <div className="form-section" style={{ borderBottom: 'none' }}>
            <div className="form-label" style={{ color: '#B45309' }}>
              <Icon name="zap" size={14} strokeWidth={2} />
              Fasi critiche del Selling Circle per quest'offerta
            </div>
            <p className="form-hint">Il sistema enfatizza queste fasi negli scenari generati. AI suggerisce in base a ticket + ciclo + complessità.</p>
            <ChipRow>
              <Chip>Approccio</Chip>
              <Chip selected variant="ai">Esplorazione</Chip>
              <Chip selected variant="ai">Presentazione (CVB)</Chip>
              <Chip selected variant="ai">Obiezioni</Chip>
              <Chip>Chiusura</Chip>
            </ChipRow>
          </div>
        </div>
      </div>

      <DevPanel title="Lo step più importante: composizione AI-assisted">
        <DevSection heading="Cosa cambia">
          <p>Il catalogo non è più una lista piatta. È il <strong>punto di composizione</strong> dove il metodo CVB viene <em>evocato dall'AI sui dati caricati</em>. Stessa logica per Beneficio personalizzato per persona, e per Fasi critiche.</p>
        </DevSection>
        <DevSection heading="Perché — lente metodo Will Sell">
          <ul>
            <li><strong>CVB</strong>: senza la matrice persona×offerta, il livello B (vero differenziale vs FAB) non è allenabile.</li>
            <li><strong>AI-assist</strong>: l'admin non deve <em>conoscere</em> il metodo, lo vede applicato e valida.</li>
            <li><strong>Realismo dei guardrail</strong>: lo sconto è per offerta. Il roleplay simula la trattativa reale.</li>
            <li><strong>Focus per offerta</strong>: enterprise pesa su Esplorazione, commodity su Chiusura.</li>
          </ul>
        </DevSection>
        <DevSection heading="Come funziona">
          <DataFlow>{`offer.pdf → NLP extract features
         → LLM apply CVB framework
         → propose: caratteristiche[], vantaggi[], benefits_per_persona{}
admin: accept/edit each suggestion
final: offer + selected_personas[] + guardrails + critical_phases
   → scenarioGenerator(brand=BSIP, policy=brand_policies)
   → returns: training_scenario`}</DataFlow>
        </DevSection>
        <DevSection heading="Note per chi sviluppa">
          <ul>
            <li>Modello dati: <code>offer</code> entity con M-N a <code>persona</code> (join <code>offer_persona</code> con <code>personalized_benefit</code>).</li>
            <li>Sconto offerta validato server-side ≤ <code>company.max_discount_cap</code>.</li>
            <li>Pipeline AI: 1) NLP extraction, 2) LLM CVB framing, 3) LLM persona-benefit cross. Salvare <code>ai_confidence_score</code>.</li>
            <li>Mantenere il PDF/XLS originale come asset; venditore può consultarlo.</li>
            <li>Validation: ogni offerta richiede ≥1 caratteristica, ≥1 vantaggio, ≥1 persona target.</li>
          </ul>
        </DevSection>
      </DevPanel>
    </div>
  );
}

function OfferCard({ iconName, iconColor = 'brand', name, meta, status, selected }) {
  const iconStyle = {
    brand: {},
    warning: { background: 'rgba(253,184,75,0.15)', color: '#B45309' },
    ai: { background: 'rgba(150,140,255,0.15)', color: 'var(--app-ai-accent)' },
  }[iconColor];

  return (
    <div className={`entity-card ${selected ? 'entity-card--selected' : ''}`}>
      <div className="entity-icon-square" style={iconStyle}><Icon name={iconName} size={18} strokeWidth={1.75} /></div>
      <div className="entity-info">
        <div className="entity-name" dangerouslySetInnerHTML={{ __html: name }} />
        <div className="entity-meta">{meta}</div>
      </div>
      <span className={`entity-status entity-status--${status}`}>
        {status === 'complete' ? 'Configurata' : 'Bozza AI'}
      </span>
    </div>
  );
}
