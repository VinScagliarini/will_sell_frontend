import { Chip, ChipRow } from '../../components/ui/Chip.jsx';
import AICard from '../../components/ui/AICard.jsx';
import Icon from '../../components/ui/Icon.jsx';
import DevPanel, { DevSection, DataFlow } from '../../components/DevPanel.jsx';

export default function Step4Personas() {
  return (
    <div className="step-detail">
      <div className="mockup">
        <div className="mockup__head">
          <h2 className="mockup__title">A4 — Libreria Buyer Personas</h2>
          <span className="mockup__step-num">STEP 4 / 7</span>
        </div>
        <p className="mockup__desc">Catalogo riusabile di interlocutori. La stessa persona si compone con più offerte (A5). Inizia da template AI o aggiungi manualmente.</p>

        <AICard heading="Template suggerite per Automotive B2B" intro="L'AI ha pre-elaborato 6 personas tipiche per il tuo settore. Cliccane una per importarla, poi personalizza.">
          <ChipRow>
            <TemplateChip>CIO Automotive</TemplateChip>
            <TemplateChip>CMO Automotive</TemplateChip>
            <TemplateChip>Buyer flotte aziendali</TemplateChip>
            <TemplateChip>Direttore After-Sales</TemplateChip>
            <TemplateChip>Responsabile Procurement</TemplateChip>
            <TemplateChip>Dealer principal</TemplateChip>
          </ChipRow>
        </AICard>

        <div className="entity-list">
          <PersonaCard
            initials="CI"
            avatarColor="ai"
            name="CIO Automotive Enterprise"
            meta="Chief Information Officer · gruppi 500+ dipendenti, mercati EU"
            tags={[{cls: 'self', label: 'Self'}, {label: 'Analitico'}, {label: 'Risk-averse'}, {label: 'Decisore + Blocker IT'}]}
            badge="In edit"
            selected
          />
          <PersonaCard
            initials="CM"
            avatarColor="warning"
            name="CMO Automotive"
            meta="Chief Marketing Officer · player premium, 200-1000 dipendenti"
            tags={[{cls: 'tribe', label: 'Tribe'}, {label: 'Visionario'}, {label: 'Decisore'}]}
          />
          <PersonaCard
            initials="BF"
            avatarColor="brand"
            name="Buyer flotte aziendali"
            meta="Procurement / Fleet Manager · aziende con 50+ veicoli"
            tags={[{cls: 'hunt', label: 'Hunt'}, {label: 'Pragmatico'}, {label: 'Influencer'}]}
          />
          <div className="add-card">
            <Icon name="plus" size={18} strokeWidth={2} />
            <span>Aggiungi nuova persona (manuale o template)</span>
          </div>
        </div>

        <div style={{ background: 'var(--brand-soft)', border: '1px solid var(--brand)', borderRadius: 16, padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div className="entity-avatar" style={{ width: 48, height: 48, fontSize: 16 }}>CI</div>
            <div>
              <h3 style={{ fontSize: 16, textTransform: 'uppercase' }}>CIO Automotive Enterprise</h3>
              <div style={{ fontSize: 12, color: 'var(--app-text-muted)' }}>Edita i dettagli della persona selezionata</div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-grid-2">
              <div>
                <div className="form-label">Nome / label <span className="form-label__req">*</span></div>
                <input className="input" defaultValue="CIO Automotive Enterprise" />
              </div>
              <div>
                <div className="form-label">Ruolo tipico</div>
                <input className="input" defaultValue="Chief Information Officer" />
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <div className="form-label">Contesto</div>
              <input className="input" defaultValue="Gruppi automotive 500+ dipendenti, mercati EU, IT centralizzato" />
            </div>
          </div>

          <div className="form-section">
            <div className="form-label">Decision role (multi-tag)</div>
            <p className="form-hint">In B2B il "veto" può venire da figure trasversali. Multi-tag riflette la realtà.</p>
            <ChipRow>
              <Chip selected>Decisore</Chip>
              <Chip>Influencer</Chip>
              <Chip selected>Blocker (security/IT)</Chip>
              <Chip>Utilizzatore</Chip>
            </ChipRow>
          </div>

          <div className="form-section">
            <div className="form-label" style={{ color: '#B45309' }}>
              <Icon name="zap" size={14} strokeWidth={2} />
              Leva motivazionale dominante
            </div>
            <p className="form-hint">Determina come il personaggio AI reagisce nel roleplay.</p>
            <div className="leva-row">
              <LevaCard iconName="leva-hunt" name="Hunt" desc="Sopravvivenza, risorse, evitare rischi" />
              <LevaCard iconName="leva-self" name="Self" desc="Crescita, competenza, riconoscimento" selected />
              <LevaCard iconName="leva-tribe" name="Tribe" desc="Appartenenza, status, allineamento" />
            </div>
          </div>

          <div className="form-section">
            <div className="form-label" style={{ color: '#B45309' }}>
              <Icon name="zap" size={14} strokeWidth={2} />
              Stile relazionale (ESCI)
            </div>
            <ChipRow>
              <Chip>Empatico</Chip>
              <Chip selected>Analitico</Chip>
              <Chip>Diretto</Chip>
              <Chip selected>Risk-averse</Chip>
              <Chip>Collaborativo</Chip>
              <Chip>Visionario</Chip>
              <Chip>Pragmatico</Chip>
            </ChipRow>
          </div>

          <div className="form-section" style={{ borderBottom: 'none' }}>
            <div className="form-grid-2">
              <div>
                <div className="form-label">Obiezioni tipiche</div>
                <ChipRow>
                  <Chip selected>Compliance / GDPR</Chip>
                  <Chip selected>Costo TCO</Chip>
                  <Chip selected>Integrazione SAP</Chip>
                  <Chip asAdd><Icon name="plus" size={11} strokeWidth={2.25} /></Chip>
                </ChipRow>
              </div>
              <div>
                <div className="form-label">Motivazioni d'acquisto</div>
                <ChipRow>
                  <Chip selected>Riduzione rischio</Chip>
                  <Chip selected>Standardizzazione</Chip>
                  <Chip selected>Innovazione governata</Chip>
                  <Chip asAdd><Icon name="plus" size={11} strokeWidth={2.25} /></Chip>
                </ChipRow>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DevPanel title="Persona = libreria riusabile + arricchita">
        <DevSection heading="Cosa cambia">
          <p>La persona diventa entità riusabile (libreria, multi-card). Si arricchisce con tre dimensioni: <strong>leva motivazionale</strong>, <strong>stile ESCI</strong>, <strong>decision role multi-tag</strong>. Template per industry pre-popolano la libreria.</p>
        </DevSection>
        <DevSection heading="Perché — lente metodo Will Sell">
          <ul>
            <li><strong>Leve motivazionali</strong> (Hunt/Self/Tribe) sono parte centrale del metodo. Senza, l'AI buyer reagisce in modo generico.</li>
            <li><strong>ESCI</strong> determina come il personaggio gestisce le emozioni nel roleplay.</li>
            <li><strong>Decision role multi-tag</strong> riflette la realtà B2B: il decisore può essere il CFO, ma il CIO è blocker IT.</li>
          </ul>
        </DevSection>
        <DevSection heading="Come funziona">
          <DataFlow>{`persona ⊕ offerta ⊕ BSIP ⊕ policy
        → scenario di training generato
        → AI buyer secondo leva + ESCI + decision_role
        → obiezioni pescate da quelle tipiche`}</DataFlow>
        </DevSection>
        <DevSection heading="Note per chi sviluppa">
          <ul>
            <li>Modello dati: <code>persona</code> entity con <code>company_id</code> FK, riusabile via M-N con <code>offer</code>.</li>
            <li>Leva motivazionale: enum singolo (<code>hunt | self | tribe</code>); opzionale secondaria con peso.</li>
            <li>ESCI: array di tag da palette controllata (4-7 valori), max 4 selezionabili.</li>
            <li>Template precompilati per industry, importabili e clonabili.</li>
            <li>Validation: minimo 2 personas per passare ad A5.</li>
          </ul>
        </DevSection>
      </DevPanel>
    </div>
  );
}

function PersonaCard({ initials, avatarColor, name, meta, tags = [], badge, selected }) {
  const colorMap = {
    ai: { background: 'rgba(150,140,255,0.12)', color: 'var(--app-ai-accent)' },
    warning: { background: 'rgba(253,184,75,0.15)', color: '#B45309' },
    brand: { background: 'var(--brand-soft)', color: 'var(--brand-deep)' },
  };
  return (
    <div className={`entity-card ${selected ? 'entity-card--selected' : ''}`}>
      <div className="entity-avatar" style={colorMap[avatarColor]}>{initials}</div>
      <div className="entity-info">
        <div className="entity-name">{name}</div>
        <div className="entity-meta">{meta}</div>
        <div className="entity-tags">
          {tags.map((t, i) => (
            <span key={i} className={`tag-mini ${t.cls ? `tag-mini--${t.cls}` : ''}`}>{t.label}</span>
          ))}
        </div>
      </div>
      {badge && <span style={{ color: 'var(--brand-deep)', fontSize: 12, fontWeight: 600 }}>{badge}</span>}
    </div>
  );
}

function LevaCard({ iconName, name, desc, selected }) {
  return (
    <div className={`leva-card ${selected ? 'leva-card--selected' : ''}`}>
      <div className="leva-card__name">
        <Icon name={iconName} size={15} strokeWidth={1.75} style={{ marginRight: 6, verticalAlign: '-2px' }} />
        {name}
      </div>
      <div className="leva-card__desc">{desc}</div>
    </div>
  );
}

function TemplateChip({ children }) {
  return (
    <Chip asAdd>
      <Icon name="plus" size={11} strokeWidth={2.25} style={{ marginRight: 4, verticalAlign: '-1px' }} />
      {children}
    </Chip>
  );
}
