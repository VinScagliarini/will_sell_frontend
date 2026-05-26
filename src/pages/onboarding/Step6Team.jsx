import { useState } from 'react';
import { Chip, ChipRow } from '../../components/ui/Chip.jsx';
import ModeToggle from '../../components/ui/ModeToggle.jsx';
import Icon from '../../components/ui/Icon.jsx';
import DevPanel, { DevSection, DataFlow } from '../../components/DevPanel.jsx';

export default function Step6Team() {
  const [mode, setMode] = useState('manual');

  return (
    <div className="step-detail">
      <div className="mockup">
        <div className="mockup__head">
          <h2 className="mockup__title">A6 — Team + Profilo professionale</h2>
          <span className="mockup__step-num">STEP 6 / 7</span>
        </div>
        <p className="mockup__desc">Aggiungi i venditori. Il <em>profilo professionale</em> (esperienza, ruolo, lingue, segmento) calibra il coaching tone iniziale e gli scenari raccomandati. Niente dati anagrafici personali (genere, età).</p>

        <ModeToggle
          options={[
            { value: 'manual', label: <><Icon name="pencil-line" size={14} strokeWidth={1.75} /> Manuale</> },
            { value: 'csv', label: <><Icon name="clipboard-list" size={14} strokeWidth={1.75} /> CSV</> },
            { value: 'sso', label: <><Icon name="key-round" size={14} strokeWidth={1.75} /> SSO / SCIM</> },
          ]}
          value={mode}
          onChange={setMode}
        />

        <div className="form-section">
          <div className="form-label">Aggiungi venditori uno per uno</div>
          <p className="form-hint">Tutti i campi sono pre-compilabili da CSV. I dati professionali sono opzionali ma migliorano sensibilmente la personalizzazione.</p>

          <div className="seller-row seller-row--header">
            <div>EMAIL</div>
            <div>NOME</div>
            <div>RUOLO</div>
            <div>ESPERIENZA</div>
            <div>LINGUE</div>
            <div></div>
          </div>
          <SellerRow email="m.rossi@acmemobility.it" name="Mario Rossi" role="Senior AM" experience="8+ anni" langs="IT, EN" />
          <SellerRow email="g.bianchi@acmemobility.it" name="Giulia Bianchi" role="Junior AM" experience="0-2 anni" langs="IT, EN, DE" />
          <SellerRow email="l.ferrari@acmemobility.it" name="Luca Ferrari" role="Fleet KAM" experience="3-7 anni" langs="IT, EN, FR" />
          <SellerRow placeholder add />
        </div>

        <div className="form-section">
          <div className="form-label" style={{ color: '#B45309' }}>
            <Icon name="zap" size={14} strokeWidth={2} />
            Profilo professionale (opzionale, no anagrafica)
          </div>
          <p className="form-hint">Solo dati professionali pertinenti al coaching. Esclusi per scelta: genere, età anagrafica, dati personali. Il venditore integra lo stile di vendita preferito nel suo onboarding.</p>
          <div className="form-grid-3">
            <div>
              <div className="form-label">Anni di esperienza commerciale</div>
              <select className="select"><option>0-2 anni (junior)</option><option>3-7 anni (mid)</option><option>8+ anni (senior)</option></select>
            </div>
            <div>
              <div className="form-label">Settore di esperienza precedente</div>
              <select className="select"><option>Automotive</option><option>SaaS B2B</option><option>Retail</option><option>Servizi finanziari</option></select>
            </div>
            <div>
              <div className="form-label">Lingue per roleplay</div>
              <ChipRow>
                <Chip selected>IT</Chip>
                <Chip selected>EN</Chip>
                <Chip>DE</Chip>
                <Chip>FR</Chip>
                <Chip>ES</Chip>
              </ChipRow>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-label" style={{ color: '#B45309' }}>
            <Icon name="zap" size={14} strokeWidth={2} />
            Assegnazione (opzionale)
          </div>
          <p className="form-hint">Assegna ogni venditore alle offerte/personas su cui deve allenarsi prioritariamente. Filtra scenari raccomandati e micropodcast.</p>
          <Assignment seller="Mario Rossi" offer="Linea EV Premium" personas="CMO Automotive, Buyer flotte" />
          <Assignment seller="Giulia Bianchi" offer="Service Plus" personas="Direttore After-Sales" />
          <Assignment seller="Luca Ferrari" offer="Fleet Solution" personas="Buyer flotte aziendali" />
        </div>

        <div className="form-section" style={{ borderBottom: 'none' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
            <input type="checkbox" defaultChecked /> Invia subito le email di invito ai venditori
          </label>
        </div>
      </div>

      <DevPanel title="Profilo professionale, non profilazione personale">
        <DevSection heading="Cosa cambia">
          <p>Lo step team raccoglie ora un <em>profilo professionale</em> (esperienza, ruolo, lingue, segmento). <strong>Esclusi per scelta</strong>: genere, età anagrafica, dati personali.</p>
        </DevSection>
        <DevSection heading="Perché — la posizione su anagrafica">
          <ul>
            <li><strong>Bias del scoring AI</strong>: alimentare con genere/età crea rischio di trattamento differenziato (AI Act EU).</li>
            <li><strong>Percezione di profilazione</strong>: la piattaforma è uno strumento di apprendimento, non un assessment.</li>
            <li><strong>Marginalità del segnale</strong>: l'età non predice come vendi. La <em>seniority professionale</em> sì.</li>
          </ul>
        </DevSection>
        <DevSection heading="Cosa il profilo professionale alimenta">
          <ul>
            <li><strong>Coaching tone</strong>: scaffolded coi junior, diretto coi senior.</li>
            <li><strong>Calibrazione difficoltà scenari</strong>: il primo scenario è tarato sul livello.</li>
            <li><strong>Scenari multilingua</strong>: roleplay nelle lingue dichiarate.</li>
            <li><strong>Knowledge gap detection</strong>: chi viene da SaaS spostato in Automotive ha gap specifici.</li>
          </ul>
        </DevSection>
        <DevSection heading="Come funziona">
          <DataFlow>{`seller.experience → coach.tone (junior|mid|senior)
seller.previous_industry → knowledge_gap.estimate
seller.languages[] → roleplay.available_languages
seller_assignment[] → engine.filter_scenarios`}</DataFlow>
        </DevSection>
        <DevSection heading="Note per chi sviluppa">
          <ul>
            <li>Modello dati: <code>seller_profile</code> con <code>experience_years_band, role, languages[], previous_industry</code>. <strong>Mai</strong> <code>gender</code> o <code>birthdate</code>.</li>
            <li>Self-assessment lato seller (5 fasi + selling style) integra dichiarativamente questo profilo.</li>
            <li>Privacy: profilo professionale visibile solo ad admin e manager diretto.</li>
            <li>Roleplay multilingua: roadmap, richiede modelli LLM dedicati e BSIP localizzato.</li>
          </ul>
        </DevSection>
      </DevPanel>
    </div>
  );
}

function SellerRow({ email, name, role, experience, langs, placeholder, add }) {
  return (
    <div className="seller-row">
      <input className="input" defaultValue={email} placeholder={placeholder ? 'email@azienda.it' : ''} />
      <input className="input" defaultValue={name} placeholder={placeholder ? 'Nome Cognome' : ''} />
      <select className="select"><option>{role || 'Seleziona ruolo…'}</option></select>
      <select className="select"><option>{experience || '—'}</option></select>
      <select className="select"><option>{langs || '—'}</option></select>
      <span style={{ color: add ? 'var(--app-ai-accent)' : 'var(--app-text-muted)', cursor: 'pointer', textAlign: 'center', fontSize: 16 }}>
        {add ? '+' : '⋯'}
      </span>
    </div>
  );
}

function Assignment({ seller, offer, personas }) {
  return (
    <div style={{ fontSize: 12, padding: '10px 14px', background: 'var(--app-bg)', borderRadius: 8, marginBottom: 4 }}>
      <strong>{seller}</strong> → <em>{offer}</em> · personas: {personas}
    </div>
  );
}
