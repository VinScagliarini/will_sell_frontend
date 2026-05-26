import Icon from '../../components/ui/Icon.jsx';
import DevPanel, { DevSection, DataFlow } from '../../components/DevPanel.jsx';

export default function Step7Launch() {
  return (
    <div className="step-detail">
      <div className="mockup">
        <div className="mockup__head">
          <h2 className="mockup__title">A7 — Lancio Piattaforma</h2>
          <span className="mockup__step-num">STEP 7 / 7</span>
        </div>
        <p className="mockup__desc">Riepilogo della configurazione, anteprima viva del primo scenario di training, attivazione.</p>

        <div className="form-section">
          <div className="form-label">Configurazione completata</div>
          <div className="summary-grid">
            <SummaryBlock title="Identità & Strategia" lines={[
              'Acme Mobility S.p.A. · Automotive · B2B + B2B2C',
              '3 fasi prioritarie del Selling Circle',
              '3 sfide commerciali attive',
            ]} />
            <SummaryBlock title="BSIP — Brand Identity" lines={[
              'Archetipo: Esploratore (sec. Saggio)',
              '7/7 dimensioni configurate',
              'Strategia di prezzo: Premium',
            ]} />
            <SummaryBlock title="Policy & Reputation" lines={[
              '3 concorrenti vietati',
              'Cap sconto aziendale: 25%',
              '5 do/don\'t critici (3 bloccanti)',
            ]} />
            <SummaryBlock title="Personas in libreria" lines={[
              '4 personas configurate',
              '3 con leva motivazionale dichiarata',
              '4 con stile ESCI definito',
            ]} />
            <SummaryBlock title="Catalogo Offerte" lines={[
              '3 offerte configurate (2 complete)',
              '9 mappature persona×offerta',
              'CVB validato per ciascuna',
            ]} />
            <SummaryBlock title="Team" lines={[
              '12 venditori invitati',
              'Profilo professionale per 12/12',
              'Assegnazioni: 9/12',
            ]} />
          </div>
        </div>

        <div className="form-section">
          <div className="form-label">Anteprima del primo scenario per Mario Rossi</div>
          <div className="scenario-preview">
            <h4><Icon name="clipboard-list" size={13} strokeWidth={2} style={{ marginRight: 6, verticalAlign: '-2px' }} />Briefing scenario generato</h4>
            <p><strong>Sei in call discovery</strong> con Anna, CMO di un gruppo automotive premium europeo (250 dipendenti, mercati DE/IT). La sua leva dominante è <strong>Tribe</strong> (status, allineamento di gruppo, narrazione). Stile: visionaria, decisore.</p>
            <p><strong>Offerta da presentare:</strong> Linea EV Premium — modelli City &amp; Touring.</p>
            <p><strong>Sfida commerciale attiva:</strong> ingresso EV con obiezioni TCO ricorrenti, rischio confronto col nuovo player cinese.</p>
            <p><strong>Stai allenando:</strong> fasi <em>Esplorazione</em> + <em>Obiezioni</em>. Il sistema scorerà il livello B di CVB e l'aderenza al BSIP "Esploratore".</p>
          </div>
        </div>

        <div className="form-section" style={{ borderBottom: 'none' }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn"><Icon name="play" size={14} strokeWidth={2} />Anteprima esperienza venditore (sandbox)</button>
            <button className="btn"><Icon name="upload" size={14} strokeWidth={1.75} />Esporta configurazione (JSON)</button>
            <button className="btn btn--primary" style={{ marginLeft: 'auto' }}>
              <Icon name="rocket" size={15} strokeWidth={1.75} />
              Attiva piattaforma e invia inviti
            </button>
          </div>
        </div>
      </div>

      <DevPanel title="Lancio = chiusura del loop di composizione">
        <DevSection heading="Cosa cambia">
          <p>Il lancio non è solo "invia inviti": mostra una <strong>anteprima viva</strong> di cosa vedrà il primo venditore al primo accesso. Aggiunto bottone <em>sandbox</em> per fare un mini-roleplay test.</p>
        </DevSection>
        <DevSection heading="Perché — lente metodo Will Sell">
          <p>Questo è il momento in cui l'admin verifica visivamente che la configurazione abbia senso. Riduce il churn da "configurato male, esperienza venditore deludente, abbandono al day-7".</p>
        </DevSection>
        <DevSection heading="Come funziona">
          <DataFlow>{`all_atoms → generatePreviewScenario(seller_id=first_active)
        → render briefing screen
        → optional: launch sandbox roleplay (max 3 turn)
        → admin can iterate before activation`}</DataFlow>
        </DevSection>
        <DevSection heading="Note per chi sviluppa">
          <ul>
            <li>Sandbox roleplay è una sessione "throwaway": non incide sui KPI seller, max 3 turni.</li>
            <li>Check di completezza pre-lancio: warning non bloccante per offerte senza personas, personas senza leva, sfide scadute.</li>
            <li>Export JSON per audit, backup, replicazione tra ambienti staging/prod.</li>
            <li>Email invito: link magico + frase calibrata sul ruolo + 1° scenario raccomandato.</li>
          </ul>
        </DevSection>
      </DevPanel>
    </div>
  );
}

function SummaryBlock({ title, lines }) {
  return (
    <div className="summary-block">
      <h4>{title}</h4>
      {lines.map((line, i) => (
        <div key={i} className="summary-line"><span className="summary-check"><Icon name="check" size={13} strokeWidth={2.5} style={{ verticalAlign: '-2px' }} /></span>{line}</div>
      ))}
    </div>
  );
}
