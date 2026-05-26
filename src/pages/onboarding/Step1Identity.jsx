import { Chip, ChipRow } from '../../components/ui/Chip.jsx';
import PhaseCard from '../../components/ui/PhaseCard.jsx';
import AICard from '../../components/ui/AICard.jsx';
import Icon from '../../components/ui/Icon.jsx';
import DevPanel, { DevSection, DataFlow } from '../../components/DevPanel.jsx';

export default function Step1Identity() {
  return (
    <div className="step-detail">
      <div className="mockup">
        <div className="mockup__head">
          <h2 className="mockup__title">A1 — Identità, Focus &amp; Sfide</h2>
          <span className="mockup__step-num">STEP 1 / 7</span>
        </div>
        <p className="mockup__desc">Identità di base, scelta strategica delle priorità di allenamento, dichiarazione delle sfide commerciali del momento.</p>

        <div className="form-section">
          <div className="form-label">Logo aziendale</div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, border: '2px dashed var(--app-border)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--app-bg)', color: 'var(--app-text-muted)' }}>
              <Icon name="building" size={28} strokeWidth={1.5} />
            </div>
            <div>
              <button className="btn btn--small">Carica logo</button>
              <p className="form-hint" style={{ margin: '6px 0 0' }}>PNG, JPG, SVG — max 5 MB</p>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-grid-2">
            <div>
              <div className="form-label">Nome azienda <span className="form-label__req">*</span></div>
              <input className="input" defaultValue="Acme Mobility S.p.A." />
            </div>
            <div>
              <div className="form-label">Settore</div>
              <select className="select"><option>Automotive</option></select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-label">Modello di vendita</div>
          <ChipRow style={{ marginBottom: 14 }}>
            <Chip>B2C</Chip>
            <Chip selected>B2B</Chip>
            <Chip selected>B2B2C</Chip>
            <Chip>Enterprise</Chip>
          </ChipRow>
          <div className="form-grid-2">
            <div>
              <div className="form-label">Dimensione team vendite</div>
              <ChipRow>
                <Chip>1–10</Chip>
                <Chip>11–50</Chip>
                <Chip selected>51–200</Chip>
                <Chip>201–500</Chip>
                <Chip>500+</Chip>
              </ChipRow>
            </div>
            <div>
              <div className="form-label">Mercati target</div>
              <ChipRow>
                <Chip selected>Italia</Chip>
                <Chip selected>Europa</Chip>
                <Chip>USA</Chip>
                <Chip>APAC</Chip>
                <Chip>LATAM</Chip>
              </ChipRow>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-label" style={{ color: '#B45309' }}>
            <Icon name="zap" size={14} strokeWidth={2} />
            Focus iniziale sul Selling Circle
          </div>
          <p className="form-hint">Indica le 2-3 fasi del metodo Will Sell su cui il team deve allenarsi prioritariamente. Orienta i primi scenari raccomandati e i micropodcast personalizzati. Modificabile in qualsiasi momento.</p>
          <PhaseCard num="1" title="Approccio" desc="empatia, comfort, fiducia iniziale (~80% impact su esito deal)" priority />
          <PhaseCard num="2" title="Esplorazione" desc="bisogni espliciti, latenti, inespressi" priority />
          <PhaseCard num="3" title="Presentazione (CVB)" desc="caratteristiche, vantaggi, benefici personalizzati" />
          <PhaseCard num="4" title="Obiezioni (A.C.T.)" desc="accogliere, comprendere, trasformare" priority />
          <PhaseCard num="5" title="Chiusura" desc="facilitare la decisione, securare next step" />
        </div>

        <div className="form-section">
          <div className="form-label" style={{ color: '#B45309' }}>
            <Icon name="zap" size={14} strokeWidth={2} />
            Priorità e sfide commerciali del momento
          </div>
          <p className="form-hint">Le sfide attive del trimestre orientano la generazione di scenari realistici e i micropodcast su tematiche calde. Rivedibili ogni trimestre dalla dashboard admin.</p>

          <AICard heading="Sfide tipiche per Automotive B2B" intro="Suggerite dall'AI in base al settore. Aggiungile con un click o personalizza.">
            <ChipRow>
              <Chip asAdd>+ Pressione su prezzo da nuovi player</Chip>
              <Chip asAdd>+ Ciclo di vendita allungato</Chip>
              <Chip asAdd>+ Ingresso EV: nuove obiezioni TCO</Chip>
              <Chip asAdd>+ Spinta upsell servizi after-sales</Chip>
              <Chip asAdd>+ Nuovo competitor cinese</Chip>
            </ChipRow>
          </AICard>

          <SfidaCard
            iconName="shield-alert"
            title="Difesa quota da nuovo competitor cinese"
            desc="Cliente fa spesso confronto su rapporto prezzo/dotazione. Necessario riformulare il valore."
            link={<>Collegato a fase: <strong>Obiezioni</strong> · Offerta: <em>Tutte</em></>}
          />
          <SfidaCard
            iconName="trending-up"
            title="Spinta upsell after-sales (manutenzione + finanziamento)"
            desc="Margine principale concentrato sul post-vendita. Il venditore tende a non proporre."
            link={<>Collegato a fase: <strong>Chiusura</strong> · Offerta: <em>Service Plus</em></>}
          />
          <SfidaCard
            iconName="puzzle"
            title="Obiezione TCO ricorrente su modelli EV"
            desc="Buyer flotte chiedono confronto totale costo possesso vs ICE. Servono dati pronti e narrativa."
            link={<>Collegato a fase: <strong>Esplorazione + Obiezioni</strong> · Offerta: <em>Linea EV</em></>}
          />
          <Chip asAdd><Icon name="plus" size={11} strokeWidth={2.25} style={{ marginRight: 4 }} />Aggiungi sfida personalizzata</Chip>
        </div>
      </div>

      <DevPanel title="Identità + Focus + Sfide: il triplo strato">
        <DevSection heading="Cosa cambia">
          <p>Lo step di identità integra ora <em>tre strati</em>: identità anagrafica (stabile), focus metodologico sulle 5 fasi (semi-stabile), sfide commerciali del momento (dinamiche, trimestrali).</p>
        </DevSection>
        <DevSection heading="Perché — lente metodo Will Sell">
          <p>I primi due strati orientano l'<strong>algoritmo di raccomandazione</strong>; il terzo dà <strong>realismo strategico</strong> agli scenari generati. Senza sfide, gli scenari sono esercizi astratti. Con sfide, il roleplay simula esattamente ciò che il venditore affronterà domani in trattativa.</p>
        </DevSection>
        <DevSection heading="Come funziona">
          <DataFlow>{`company.industry → AI suggest sfide template
admin: accept / reject / customize
sfida.linked_phase → priority for scenario generation
sfida.linked_offer → contextual flavor for AI buyer simulation`}</DataFlow>
        </DevSection>
        <DevSection heading="Note per chi sviluppa">
          <ul>
            <li>Modello dati: <code>company.focus_phases[]</code> (max 3) + <code>company.commercial_challenges[]</code> entity con <code>title, description, linked_phase?, linked_offer_id?, severity, expires_at</code></li>
            <li>Template sfide per industry: libreria precompilata maintained centralmente.</li>
            <li>Le sfide sono editabili dall'admin dashboard, non solo in onboarding. Banner persistente per quelle in scadenza.</li>
            <li>Validation: max 5 sfide attive (oltre, segnale si dissolve).</li>
          </ul>
        </DevSection>
      </DevPanel>
    </div>
  );
}

function SfidaCard({ iconName, title, desc, link }) {
  return (
    <div className="sfida-card">
      <div className="sfida-card__icon"><Icon name={iconName} size={18} strokeWidth={1.75} /></div>
      <div style={{ flex: 1 }}>
        <div className="sfida-card__title">{title}</div>
        <div className="sfida-card__desc">{desc}</div>
        {link && <div className="sfida-card__link"><Icon name="arrow-right" size={11} strokeWidth={2} style={{ verticalAlign: 'middle', marginRight: 4 }} />{link}</div>}
      </div>
    </div>
  );
}
