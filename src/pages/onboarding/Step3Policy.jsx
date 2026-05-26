import { Chip, ChipRow } from '../../components/ui/Chip.jsx';
import Slider from '../../components/ui/Slider.jsx';
import Icon from '../../components/ui/Icon.jsx';
import DevPanel, { DevSection, DataFlow } from '../../components/DevPanel.jsx';

export default function Step3Policy() {
  return (
    <div className="step-detail">
      <div className="mockup">
        <div className="mockup__head">
          <h2 className="mockup__title">A3 — Policy Brand &amp; Reputation</h2>
          <span className="mockup__step-num">STEP 3 / 7</span>
        </div>
        <p className="mockup__desc">Solo le regole reputazionali assolute, mai violabili in nessuno scenario. Lo sconto massimo va per offerta (step A5).</p>

        <div className="form-section">
          <div className="form-label">Concorrenti da non menzionare</div>
          <p className="form-hint">Il sistema rileva anche menzioni indirette ("il principale player tedesco") e penalizza il BAS.</p>
          <ChipRow>
            <Chip selected variant="danger">CompetitorX GmbH</Chip>
            <Chip selected variant="danger">RivalCorp S.p.A.</Chip>
            <Chip selected variant="danger">DragonMobility (CN)</Chip>
            <Chip asAdd><Icon name="plus" size={11} strokeWidth={2.25} style={{ marginRight: 4 }} />Aggiungi concorrente</Chip>
          </ChipRow>
        </div>

        <div className="form-section">
          <div className="form-label">Informazioni riservate (categorie)</div>
          <p className="form-hint">Categorie di dati che il venditore non deve mai divulgare in conversazione.</p>
          <textarea className="textarea" rows="3" defaultValue="Margini di profitto, listini wholesale raw, pipeline clienti, roadmap interna, accordi con fornitori, dati finanziari non pubblici" />
        </div>

        <div className="form-section">
          <div className="form-label">Sconto massimo aziendale (cap assoluto)</div>
          <p className="form-hint">Soglia oltre la quale nessuna offerta può andare. I cap specifici per offerta (più restrittivi) si impostano in A5.</p>
          <Slider percent={50} leftLabel="0%" rightLabel="50%" />
          <div style={{ textAlign: 'center', color: 'var(--brand-deep)', fontWeight: 600, marginTop: -4, fontFamily: 'var(--ds-font-mono)' }}>25%</div>
        </div>

        <div className="form-section">
          <div className="form-label">Do's &amp; Don'ts critici (severity)</div>
          <p className="form-hint">Comportamenti scorati ovunque, indipendenti dall'offerta.</p>
          <RuleItem type="do" text="Ascolto attivo: verificare sempre la comprensione" severity="critical" />
          <RuleItem type="do" text="Citare fonti per dati di mercato e benchmark" severity="recommended" />
          <RuleItem type="dont" text="Promesse non verificabili (performance, tempi, esiti)" severity="blocking" />
          <RuleItem type="dont" text="Pressione artificiale o creazione urgenza fittizia" severity="blocking" />
          <RuleItem type="dont" text="Confronto diretto con concorrenti vietati" severity="blocking" />
          <Chip asAdd><Icon name="plus" size={11} strokeWidth={2.25} style={{ marginRight: 4 }} />Aggiungi regola</Chip>
        </div>
      </div>

      <DevPanel title="Separare policy reputazionali da guardrail di offerta">
        <DevSection heading="Cosa cambia">
          <p>Il vecchio "Guardrail Commerciali" era un misto eterogeneo. Lo splittiamo: qui solo le policy aziendali assolute. Tutto ciò che è specifico per offerta si sposta in A5.</p>
        </DevSection>
        <DevSection heading="Perché — lente metodo Will Sell">
          <p>Queste regole sono <strong>scorate ovunque</strong>, in ogni scenario, indipendentemente dall'offerta. Sono parte del BAS, non del scoring tecnico di vendita. Conseguenza: un'azienda con 5 linee di prodotto non è più costretta a impostare uno sconto massimo "minimo comune denominatore".</p>
        </DevSection>
        <DevSection heading="Come funziona">
          <DataFlow>{`ogni response_seller → check brand_policies[]
                  → if violation: BAS penalty + flag rosso
                  → mostrato nel replay annotato
                  → micropodcast remediation suggerito`}</DataFlow>
        </DevSection>
        <DevSection heading="Note per chi sviluppa">
          <ul>
            <li>Modello dati: <code>brand_policies</code> entity 1-1 con <code>company</code>; sub-entity <code>policy_rule(type, content, severity)</code>.</li>
            <li>Severity enum: <code>blocking | critical | recommended</code>. Solo i primi due penalizzano il BAS.</li>
            <li>Detection menzioni indirette: usare LLM check semantico, non string match.</li>
            <li>Cap aziendale è upper-bound: i cap di offerta in A5 validati ≤ cap aziendale.</li>
          </ul>
        </DevSection>
      </DevPanel>
    </div>
  );
}

function RuleItem({ type, text, severity }) {
  return (
    <div className={`rule-item rule-item--${type}`}>
      <span className="rule-item__icon">
        <Icon name={type === 'do' ? 'check' : 'x'} size={16} strokeWidth={2.25} />
      </span>
      <span className="rule-item__text">{text}</span>
      <span className={`severity severity--${severity}`}>
        {severity === 'blocking' ? 'Bloccante' : severity === 'critical' ? 'Critico' : 'Raccomandato'}
      </span>
    </div>
  );
}
