import { useState } from 'react';
import { Chip, ChipRow } from '../../components/ui/Chip.jsx';
import Slider from '../../components/ui/Slider.jsx';
import Accordion from '../../components/ui/Accordion.jsx';
import AICard from '../../components/ui/AICard.jsx';
import ModeToggle from '../../components/ui/ModeToggle.jsx';
import Icon from '../../components/ui/Icon.jsx';
import DevPanel, { DevSection, DataFlow } from '../../components/DevPanel.jsx';

const ARCHETYPES = [
  { icon: 'arch-innocente', name: 'Innocente' },
  { icon: 'arch-saggio', name: 'Saggio' },
  { icon: 'arch-eroe', name: 'Eroe' },
  { icon: 'arch-fuorilegge', name: 'Fuorilegge' },
  { icon: 'arch-mago', name: 'Mago' },
  { icon: 'arch-uomo-comune', name: 'Uomo comune' },
  { icon: 'arch-amante', name: 'Amante' },
  { icon: 'arch-buffone', name: 'Buffone' },
  { icon: 'arch-custode', name: 'Custode' },
  { icon: 'arch-creatore', name: 'Creatore' },
  { icon: 'arch-sovrano', name: 'Sovrano' },
  { icon: 'arch-esploratore', name: 'Esploratore' },
];

export default function Step2BSIP() {
  const [mode, setMode] = useState('upload');

  return (
    <div className="step-detail">
      <div className="mockup">
        <div className="mockup__head">
          <h2 className="mockup__title">A2 — Brand &amp; Sales Identity Profile</h2>
          <span className="mockup__step-num">STEP 2 / 7</span>
        </div>
        <p className="mockup__desc">L'identità di brand è la rubrica trasversale di scoring per ogni scenario di training. Carica il brand book o configura manualmente le 7 dimensioni.</p>

        <ModeToggle
          options={[
            { value: 'upload', label: <><Icon name="book-open" size={14} strokeWidth={1.75} /> Upload brand book</> },
            { value: 'manual', label: <><Icon name="pencil-line" size={14} strokeWidth={1.75} /> Configura manualmente</> },
          ]}
          value={mode}
          onChange={setMode}
        />

        {mode === 'upload' && (
          <>
            <div className="dropzone dropzone--uploaded">
              <span className="dropzone__icon"><Icon name="file-text" size={26} strokeWidth={1.5} /></span>
              <div>
                <div className="dropzone__file-name">Brand_Book_Acme_Mobility_2026.pdf</div>
                <div className="dropzone__file-meta">2.4 MB · caricato 2 minuti fa</div>
              </div>
              <span className="dropzone__file-status"><Icon name="check" size={14} strokeWidth={2.5} style={{ marginRight: 4, verticalAlign: 'middle' }} />Estratto</span>
            </div>

            <AICard heading="7 dimensioni estratte automaticamente" intro="L'AI ha analizzato il brand book ed è arrivata a queste proposte. Valida o modifica ogni sezione qui sotto." />
          </>
        )}

        <Accordion num="1" title="Archetipo" defaultOpen>
          <div className="form-label" style={{ marginBottom: 8 }}>Archetipo primario <span className="form-label__req">*</span></div>
          <div className="archetype-grid">
            {ARCHETYPES.map(({ icon, name }) => (
              <div
                key={name}
                className={`archetype-cell ${name === 'Esploratore' ? 'archetype-cell--selected' : ''}`}
              >
                <span className="archetype-cell__icon"><Icon name={icon} size={20} strokeWidth={1.5} /></span>
                {name}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12 }}>
            <div className="form-label">Archetipo secondario (opzionale)</div>
            <select className="select"><option>Saggio</option></select>
          </div>
        </Accordion>

        <Accordion num="2" title="Registro linguistico">
          <Slider label="Formalità" value="3 / 5" percent={60} leftLabel="Informale" rightLabel="Formale" />
          <div style={{ marginTop: 14 }} />
          <Slider label="Tecnicità" value="3 / 5" percent={60} leftLabel="Accessibile" rightLabel="Tecnico" />
          <div style={{ marginTop: 14 }} />
          <Slider label="Esclusività" value="4 / 5" percent={75} leftLabel="Democratico" rightLabel="Esclusivo" />
        </Accordion>

        <Accordion num="3" title="Vocabolario">
          <div className="form-label">Parole approvate</div>
          <ChipRow style={{ marginBottom: 12 }}>
            <Chip selected>esperienza</Chip>
            <Chip selected>scoperta</Chip>
            <Chip selected>prestazione</Chip>
            <Chip selected>sostenibilità</Chip>
            <Chip selected>innovazione</Chip>
            <Chip asAdd>+ Aggiungi</Chip>
          </ChipRow>
          <div className="form-label">Parole vietate</div>
          <ChipRow>
            <Chip selected variant="danger">economico</Chip>
            <Chip selected variant="danger">sconto</Chip>
            <Chip selected variant="danger">basico</Chip>
            <Chip asAdd>+ Aggiungi</Chip>
          </ChipRow>
        </Accordion>

        <Accordion num="4" title="Valori">
          <div className="form-label">Valori fondanti del brand</div>
          <ChipRow>
            <Chip selected>Curiosità</Chip>
            <Chip selected>Integrità</Chip>
            <Chip selected>Innovazione responsabile</Chip>
            <Chip selected>Eccellenza tecnica</Chip>
            <Chip asAdd>+ Aggiungi</Chip>
          </ChipRow>
        </Accordion>

        <Accordion num="5" title="Do's &amp; Don'ts">
          <RuleItem type="do" text="Ascoltare attivamente prima di proporre" severity="recommended" />
          <RuleItem type="do" text="Verificare comprensione con riformulazione" severity="recommended" />
          <RuleItem type="dont" text="Promesse di performance non verificabili" severity="blocking" />
          <RuleItem type="dont" text="Pressione artificiale o urgenza fittizia" severity="blocking" />
        </Accordion>

        <Accordion num="6" title="Registro emotivo">
          <div className="form-label">Emozioni primarie da attivare</div>
          <ChipRow style={{ marginBottom: 12 }}>
            <Chip selected>Fiducia</Chip>
            <Chip selected>Curiosità</Chip>
            <Chip selected>Senso di scoperta</Chip>
            <Chip>Esclusività</Chip>
            <Chip>Empowerment</Chip>
          </ChipRow>
          <div className="form-label">Emozioni vietate</div>
          <ChipRow style={{ marginBottom: 12 }}>
            <Chip selected variant="danger">Paura</Chip>
            <Chip selected variant="danger">Urgenza artificiale</Chip>
            <Chip selected variant="danger">Senso di colpa</Chip>
          </ChipRow>
          <div className="form-label">Energia dominante</div>
          <ChipRow>
            <Chip>Maschile</Chip>
            <Chip>Femminile</Chip>
            <Chip>Neutro</Chip>
            <Chip selected>Dinamico</Chip>
            <Chip>Empatico</Chip>
          </ChipRow>
        </Accordion>

        <Accordion num="7" title="Aaker &amp; Strategia di prezzo">
          <Slider label="Sincerità" value="60 / 100" percent={60} />
          <div style={{ marginTop: 12 }} />
          <Slider label="Eccitazione" value="75 / 100" percent={75} />
          <div style={{ marginTop: 12 }} />
          <Slider label="Competenza" value="85 / 100" percent={85} />
          <div style={{ marginTop: 12 }} />
          <Slider label="Sofisticazione" value="70 / 100" percent={70} />
          <div style={{ marginTop: 12 }} />
          <Slider label="Robustezza" value="65 / 100" percent={65} />
          <div className="form-label" style={{ marginTop: 16 }}>Strategia di prezzo</div>
          <ChipRow>
            <Chip selected>Premium</Chip>
            <Chip>Value for money</Chip>
            <Chip>Competitivo</Chip>
            <Chip>Freemium</Chip>
            <Chip>Su misura</Chip>
            <Chip>Low-cost</Chip>
          </ChipRow>
        </Accordion>
      </div>

      <DevPanel title="BSIP prima di personas e offerte">
        <DevSection heading="Cosa cambia">
          <p>Il BSIP era A3, lo anticipiamo a A2. Mantenuto il toggle <strong>Upload brand book / Configura manualmente</strong>. L'upload triggera estrazione AI delle 7 dimensioni, l'admin valida/modifica.</p>
        </DevSection>
        <DevSection heading="Perché — lente metodo Will Sell">
          <p>Il BSIP è la <strong>rubrica di scoring trasversale</strong> applicata a ogni risposta del venditore in roleplay. Genera il <strong>BAS (Brand Ambassador Score)</strong>. Senza BSIP configurato, ogni altro asset non può essere collegato all'identità di brand.</p>
        </DevSection>
        <DevSection heading="Come funziona">
          <DataFlow>{`brand_book.pdf → NLP extract → bsip_draft (7 dimensions)
admin reviews each accordion → validates/edits
seller_response in roleplay → BSIP rubric check
                            → BAS score 0-100
                            → real-time annotation`}</DataFlow>
        </DevSection>
        <DevSection heading="Note per chi sviluppa">
          <ul>
            <li>Modello dati: <code>brand_profile</code> entity riusabile (1-1 con company in v1; M-N per multi-brand in roadmap).</li>
            <li>Required: archetipo, registro linguistico, valori, almeno 1 do/don't bloccante. Le altre optional.</li>
            <li>Estrazione AI con fallback: se il brand book non contiene info, mostrare campo vuoto + suggerimento.</li>
            <li>Salvare anche il brand book originale come asset (consultabile dai venditori in roadmap).</li>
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
