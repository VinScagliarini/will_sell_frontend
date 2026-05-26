import { ArrowRight, Plus, Send, Upload, CheckCircle2, AlertTriangle, ShieldCheck, LayoutDashboard, Library } from 'lucide-react';
import styles from './flow.module.css';

/* Mockup astratti CSS-based delle schermate dell'app.
   Non sono screenshot fedeli — sono wireframe che evocano la struttura visiva
   della schermata cui si riferisce lo step, per dare il "sotto al cofano" feel:
   a sinistra cosa vede l'utente, a destra cosa fa il sistema.
*/

function PhoneFrame({ children, label }) {
  return (
    <div className={styles.phoneFrame}>
      <div className={styles.phoneNotch} />
      <div className={styles.phoneScreen}>
        <div className={styles.phoneStatusBar}>
          <span>9:41</span>
          <div className={styles.phoneStatusIcons}>
            <span className={styles.phoneSignal} />
            <span className={styles.phoneWifi} />
            <span className={styles.phoneBattery} />
          </div>
        </div>
        {label && <div className={styles.mockLabel}>{label}</div>}
        <div className={styles.mockScreen}>{children}</div>
      </div>
      <div className={styles.phoneHomeIndicator} />
    </div>
  );
}

function DesktopFrame({ children, label }) {
  return (
    <div className={styles.desktopFrame}>
      <div className={styles.desktopTopbar}>
        <span className={styles.desktopDot} style={{ background: '#ef4444' }} />
        <span className={styles.desktopDot} style={{ background: '#f59e0b' }} />
        <span className={styles.desktopDot} style={{ background: '#10b981' }} />
        <div className={styles.desktopUrlBar}>willsell.app{label ? '/' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '') : ''}</div>
      </div>
      <div className={styles.desktopScreen}>
        <div className={styles.mockScreen}>{children}</div>
      </div>
    </div>
  );
}

function PlainFrame({ children, label }) {
  // Governance: non c'è una "schermata utente" — sono meccaniche interne.
  // Rappresentazione astratta: pannello plain con label come header diagram.
  return (
    <div className={styles.plainFrame}>
      {label && <div className={styles.plainLabel}>{label}</div>}
      <div className={styles.mockScreen}>{children}</div>
    </div>
  );
}

function Frame({ children, label, frame = 'phone' }) {
  if (frame === 'desktop') return <DesktopFrame label={label}>{children}</DesktopFrame>;
  if (frame === 'plain') return <PlainFrame label={label}>{children}</PlainFrame>;
  return <PhoneFrame label={label}>{children}</PhoneFrame>;
}

function Tabs({ active, items }) {
  return (
    <div className={styles.mockTabs}>
      {items.map((t) => (
        <div key={t} className={t === active ? styles.mockTabActive : styles.mockTab}>{t}</div>
      ))}
    </div>
  );
}

function Card({ tag, title, body, color = '#6366f1', accent }) {
  return (
    <div className={styles.mockCard} style={{ '--mock-card-accent': color }}>
      {tag && <span className={styles.mockCardTag}>{tag}</span>}
      {accent && <div className={styles.mockCardAccent} style={{ background: accent }} />}
      <div className={styles.mockCardTitle}>{title}</div>
      {body && <div className={styles.mockCardBody}>{body}</div>}
    </div>
  );
}

function Bar({ pct, color = '#5eead4' }) {
  return (
    <div className={styles.mockBar}>
      <div className={styles.mockBarFill} style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   LANE COACH — 7 mockup
   ───────────────────────────────────────────────────────── */
function CoachHomeSessione() {
  return (
    <Frame label="Coach Home · La tua sessione">
      <div className={styles.mockGreeting}>Ciao Maria,<br /><span className={styles.mockGreetingSub}>non perdiamo il ritmo!</span></div>
      <Tabs active="La tua sessione" items={['La tua sessione', 'Il tuo Coach', 'I tuoi allenamenti']} />
      <Card title="Parti con la tua sessione quotidiana" body={<><div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Punteggio generale</div><Bar pct={78} /></>} color="#5eead4" />
      <div className={styles.mockRow}>
        <Card tag="Cliente" title="Coppia con due bambini" color="#fb7185" />
        <Card tag="Offerta" title="Crociera Mediterraneo" color="#f59e0b" />
      </div>
      <Card tag="Missione" title="Discovery sotto pressione" body={<div className={styles.mockChips}><span>Crociera</span><span>Coppia</span><span>Obiezioni</span></div>} color="#a855f7" />
    </Frame>
  );
}

function CoachHomeCoach() {
  return (
    <Frame label="Coach Home · Il tuo Coach (FreeChat)">
      <Tabs active="Il tuo Coach" items={['La tua sessione', 'Il tuo Coach', 'I tuoi allenamenti']} />
      <div className={styles.mockChatBox}>
        <div className={styles.mockBubbleUser}>Domani ho una vendita importante, come mi preparo?</div>
        <div className={styles.mockBubbleCoach}>Ottima domanda. Iniziamo dal contesto: che tipo di buyer ti aspetti?…</div>
        <div className={styles.mockSuggestMission}><strong>Suggerimento</strong>: prova la missione "Discovery sotto pressione"</div>
      </div>
      <div className={styles.mockInput}><Plus size={12} /><span>scrivi al coach…</span><Send size={12} /></div>
    </Frame>
  );
}

function CoachHomeLibrary() {
  return (
    <Frame label="Coach Home · I tuoi allenamenti">
      <Tabs active="I tuoi allenamenti" items={['La tua sessione', 'Il tuo Coach', 'I tuoi allenamenti']} />
      <div className={styles.mockFilters}><span className={styles.mockFilterActive}>Tutti</span><span>Cliente</span><span>Offerta</span><span>Missione</span></div>
      <div className={styles.mockGrid2}>
        <Card tag="Cliente" title="Famiglia 4 persone" color="#fb7185" />
        <Card tag="Offerta" title="All inclusive estate" color="#f59e0b" />
        <Card tag="Missione" title="Closing entro 5 turni" color="#a855f7" />
        <Card tag="Cliente" title="Coppia retired" color="#fb7185" />
      </div>
    </Frame>
  );
}

function CoachBrief() {
  return (
    <Frame label="Coach Brief">
      <div className={styles.mockBriefHero}>
        <span className={styles.mockBriefTag}>SCENARIO</span>
        <div className={styles.mockBriefTitle}>Coppia con due bambini</div>
        <div className={styles.mockBriefMeta}>Difficoltà: media · Obiettivo: chiudere preventivo</div>
      </div>
      <div className={styles.mockBriefBody}>
        <p><strong>Contesto.</strong> Una coppia 35-40 con due bambini cerca una vacanza estiva in agenzia. Hanno un budget cauto ma vogliono comfort. Maria padre vuole valutare, la madre decide.</p>
        <p><strong>Rules of the game.</strong> Massimo 12 turni. Compliance brand attiva. Cross-sell ammesso solo dopo discovery completato.</p>
      </div>
      <div className={styles.mockCtaPrimary}>Inizia →</div>
    </Frame>
  );
}

function CoachChat() {
  return (
    <Frame label="Coach Chat · Roleplay">
      <div className={styles.mockChatHeader}>
        <div className={styles.mockChatAvatar}>M</div>
        <div><strong>Maria</strong><div className={styles.mockChatMeta}>buyer · turno 3/12</div></div>
      </div>
      <div className={styles.mockChatBox}>
        <div className={styles.mockBubbleBuyer}>Sinceramente non so se è il momento giusto per spendere così tanto.</div>
        <div className={styles.mockBubbleUser}>Capisco la preoccupazione. Posso chiederle cosa la fa esitare?</div>
        <div className={styles.mockBubbleBuyer}>L'imprevedibilità dei bambini. E se uno si ammala?</div>
      </div>
      <div className={styles.mockChatHints}><CheckCircle2 size={11} /><span>Compliance: pass · De-esc L0</span></div>
      <div className={styles.mockInput}><Plus size={12} /><span>la tua risposta…</span><Send size={12} /></div>
    </Frame>
  );
}

function CoachDebrief() {
  return (
    <Frame label="Coach Debrief">
      <div className={styles.mockBriefHero}>
        <span className={styles.mockBriefTag}>FEEDBACK NARRATIVO</span>
        <div className={styles.mockBriefTitle}>Hai gestito bene l'obiezione iniziale</div>
      </div>
      <div className={styles.mockDebriefText}>
        Maria, il tuo approach con la coppia è stato solido. La domanda sull'esitazione ha aperto spazio. Però sul Closing hai accelerato troppo — il padre non era ancora pronto…
      </div>
      <div className={styles.mockHighlights}>
        <span>Highlight: turno 5</span><span>Highlight: turno 8</span><span>Highlight: turno 11</span>
      </div>
    </Frame>
  );
}

function CoachScore() {
  const dims = [
    { label: 'Approach', v: 71 },
    { label: 'Discovery', v: 68 },
    { label: 'Presentation', v: 74 },
    { label: 'Objections', v: 55 },
    { label: 'Closing', v: 48 },
    { label: 'Brand', v: 82 },
  ];
  return (
    <Frame label="Coach Score">
      <div className={styles.mockScoreBig}>67%</div>
      <div className={styles.mockScoreLabel}>punteggio sessione</div>
      <div className={styles.mockScoreList}>
        {dims.map((d) => (
          <div key={d.label} className={styles.mockScoreRow}>
            <span className={styles.mockScoreDim}>{d.label}</span>
            <Bar pct={d.v} color={d.v >= 70 ? '#5eead4' : d.v >= 60 ? '#fcd34d' : '#fb7185'} />
            <span className={styles.mockScoreVal}>{d.v}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ─────────────────────────────────────────────────────────
   LANE MANAGER — 4 mockup
   ───────────────────────────────────────────────────────── */
function ManagerDashboard() {
  return (
    <Frame label="Manager · Dashboard" frame="desktop">
      <div className={styles.mockDashRow}>
        <div className={styles.mockDashTitle}><LayoutDashboard size={14} /> Leaderboard team</div>
      </div>
      <div className={styles.mockTableRows}>
        <div className={styles.mockTableRow}><span>Maria</span><span>Discovery 62</span><span style={{ color: '#10b981' }}>+5</span><span>watch</span></div>
        <div className={styles.mockTableRow}><span>Luca</span><span>Closing 48</span><span style={{ color: '#ef4444' }}>-3</span><span>intervene</span></div>
        <div className={styles.mockTableRow}><span>Sara</span><span>Approach 71</span><span style={{ color: '#10b981' }}>+2</span><span>ok</span></div>
      </div>
      <div className={styles.mockDashTitle}><AlertTriangle size={14} /> Coaching pipeline</div>
      <div className={styles.mockMiniList}>
        <span>• Marco — coaching_sync_on_objections</span>
        <span>• Anna — reassign_easier_scenario</span>
      </div>
    </Frame>
  );
}

function Manager1on1() {
  return (
    <Frame label="Manager · 1:1 prep — Maria" frame="desktop">
      <div className={styles.mockBriefMeta}>Prossimo 1:1 · mar 16:00 · 30 min</div>
      <div className={styles.mockBriefBody}>
        <p>• Discovery score +5 ultimi 3 sessioni — consolidare</p>
        <p>• Closing sotto soglia 48% — sessione mirata</p>
        <p>• Pattern detection forte — sfidare buyer adversarial</p>
      </div>
      <div className={styles.mockCtaPrimary}>Apri sessione 1:1 →</div>
    </Frame>
  );
}

function ManagerAssign() {
  return (
    <Frame label="Manager · Assegna scenario" frame="desktop">
      <div className={styles.mockBriefMeta}>Wizard · 3 step</div>
      <div className={styles.mockBriefBody}>
        <p><strong>1.</strong> Seleziona seller: <code>Maria</code></p>
        <p><strong>2.</strong> Focus: <code>Closing</code> · Difficoltà: <code>Hard</code></p>
        <p><strong>3.</strong> Manager notes: "vorrei la sfida col buyer adversarial Z"</p>
      </div>
      <div className={styles.mockCtaPrimary}>Genera scenario →</div>
    </Frame>
  );
}

function ManagerROI() {
  return (
    <Frame label="Manager · ROI mensile" frame="desktop">
      <div className={styles.mockScoreBig} style={{ color: '#10b981' }}>+12%</div>
      <div className={styles.mockScoreLabel}>pipeline velocity vs baseline</div>
      <div className={styles.mockBriefBody}>
        <p>Confidence: <strong style={{ color: '#f59e0b' }}>medium</strong></p>
        <p>Sample: N=45 sessioni · mese corrente</p>
      </div>
    </Frame>
  );
}

/* ─────────────────────────────────────────────────────────
   LANE ADMIN — 4 mockup
   ───────────────────────────────────────────────────────── */
function AdminWizard() {
  const steps = ['Identità tenant', 'BSIP brand', 'Offerta', 'Guardrail', 'Profili cliente', 'Team', 'Pubblica'];
  return (
    <Frame label="Admin · Onboarding wizard" frame="desktop">
      <div className={styles.mockWizardSteps}>
        {steps.map((s, i) => (
          <div key={s} className={i === 2 ? styles.mockWizardStepActive : styles.mockWizardStep}>
            <span className={styles.mockWizardNum}>{i + 1}</span>
            <span>{s}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function AdminKB() {
  return (
    <Frame label="Admin · KB upload" frame="desktop">
      <div className={styles.mockUploadZone}>
        <Upload size={28} />
        <div>Drop materiali brand qui</div>
        <div className={styles.mockUploadHint}>PDF, DOCX, MD · workspace_id segregato</div>
      </div>
      <div className={styles.mockMiniList}>
        <span><CheckCircle2 size={11} /> BSIP_2026.pdf</span>
        <span><CheckCircle2 size={11} /> donts_commerciali.md</span>
        <span><CheckCircle2 size={11} /> commercial_challenges.docx</span>
      </div>
    </Frame>
  );
}

function AdminLibrary() {
  return (
    <Frame label="Admin · Scenario library" frame="desktop">
      <div className={styles.mockBriefMeta}>24 scenari · 18 approved · 6 pending review</div>
      <div className={styles.mockGrid2}>
        <Card tag="approved" title="Coppia con bambini" color="#10b981" />
        <Card tag="approved" title="Famiglia 4" color="#10b981" />
        <Card tag="pending" title="Boomer retired" color="#f59e0b" />
        <Card tag="approved" title="Single business" color="#10b981" />
      </div>
    </Frame>
  );
}

function AdminCompliance() {
  return (
    <Frame label="Admin · Compliance dashboard" frame="desktop">
      <div className={styles.mockBriefMeta}>Mese corrente · 1247 payload validati</div>
      <div className={styles.mockBriefBody}>
        <p>Pass: <strong style={{ color: '#10b981' }}>96.4%</strong></p>
        <p>Warn: <strong style={{ color: '#f59e0b' }}>3.1%</strong> · auto-remediated</p>
        <p>Block: <strong style={{ color: '#ef4444' }}>0.5%</strong> · escalation</p>
      </div>
    </Frame>
  );
}

/* ─────────────────────────────────────────────────────────
   LANE BACKGROUND — 3 mockup astratti
   ───────────────────────────────────────────────────────── */
function BgPreemit() {
  return (
    <Frame label="In linea su ogni output AI" frame="plain">
      <div className={styles.mockGovHero}>
        <ShieldCheck size={36} color="#ef4444" />
        <div className={styles.mockGovTitle}>Pre-emission check</div>
        <div className={styles.mockGovSub}>Compliance Validator · Haiku &lt;300ms</div>
      </div>
      <div className={styles.mockMiniList}>
        <span><CheckCircle2 size={11} color="#10b981" /> PII regex · pass</span>
        <span><CheckCircle2 size={11} color="#10b981" /> tenant_id match · pass</span>
        <span><AlertTriangle size={11} color="#f59e0b" /> brand donts · warn → auto-remediate</span>
      </div>
    </Frame>
  );
}

function BgWelfare() {
  return (
    <Frame label="Async parallel ogni turno" frame="plain">
      <div className={styles.mockGovHero}>
        <div className={styles.mockGovTitle}>De-escalation Classifier</div>
        <div className={styles.mockGovSub}>Haiku &lt;200ms parallel async</div>
      </div>
      <div className={styles.mockDeescLevels}>
        <span className={styles.mockL0}>L0 normale</span>
        <span className={styles.mockL1}>L1 lieve</span>
        <span className={styles.mockL2}>L2 disagio</span>
        <span className={styles.mockL3}>L3 stop+HR</span>
      </div>
    </Frame>
  );
}

function BgAudit() {
  return (
    <Frame label="DPO portal (futuro)" frame="plain">
      <div className={styles.mockGovHero}>
        <Library size={36} color="#94a3b8" />
        <div className={styles.mockGovTitle}>Audit log</div>
        <div className={styles.mockGovSub}>welfare_audit_log + compliance_audit_log</div>
      </div>
      <div className={styles.mockMiniList}>
        <span>2026-05-21 14:23 · L3 anonimized · HR-only</span>
        <span>2026-05-21 14:31 · compliance block · audit_trail_id #4521</span>
        <span>2026-05-21 14:47 · L1 logged · standard</span>
      </div>
    </Frame>
  );
}

/* ─────────────────────────────────────────────────────────
   LANE SCENARIO GOVERNANCE — 5 mockup desktop
   ───────────────────────────────────────────────────────── */
function AdminScenarioTrigger() {
  return (
    <Frame label="Admin · Trigger generation" frame="desktop">
      <div className={styles.mockBriefMeta}>Configura batch generation</div>
      <div className={styles.mockBriefBody}>
        <p><strong>Focus phase:</strong> <code>Closing</code></p>
        <p><strong>Difficoltà:</strong> <code>Hard</code></p>
        <p><strong>Volume target:</strong> <code>12 scenari</code></p>
        <p><strong>Persona type:</strong> <code>Buyer adversarial</code></p>
      </div>
      <div className={styles.mockCtaPrimary}>Avvia generazione →</div>
    </Frame>
  );
}

function AdminScenarioCandidates() {
  return (
    <Frame label="Admin · Candidati in generazione" frame="desktop">
      <div className={styles.mockBriefMeta}>Batch in corso · 8/12 generati</div>
      <div className={styles.mockMiniList}>
        <span><CheckCircle2 size={11} color="#10b981" /> Buyer scetticone su sconti — compliance pass</span>
        <span><CheckCircle2 size={11} color="#10b981" /> Decisore tecnico CTO — compliance pass</span>
        <span><AlertTriangle size={11} color="#f59e0b" /> Buyer urgenza fittizia — warn brand donts (auto-remediated)</span>
        <span><CheckCircle2 size={11} color="#10b981" /> CFO budget cap — compliance pass</span>
        <span style={{ color: 'var(--ws-color-text-muted)' }}>… 4 candidati in attesa di review</span>
      </div>
    </Frame>
  );
}

function AdminScenarioReview() {
  return (
    <Frame label="Manager · Review queue" frame="desktop">
      <div className={styles.mockBriefHero}>
        <span className={styles.mockBriefTag}>SCENARIO CANDIDATO</span>
        <div className={styles.mockBriefTitle}>Buyer adversarial sul prezzo</div>
        <div className={styles.mockBriefMeta}>Closing · Hard · 6 turni · audit_trail #4521</div>
      </div>
      <div className={styles.mockBriefBody}>
        <p>Il CFO mostra resistenza sistematica al prezzo. Sfida il seller a mantenere valore senza sconti…</p>
      </div>
      <div className={styles.mockRow}>
        {/* WHY: simulating real app CTA colors inside mockup — green=approve, indigo=edit semantic states */}
        <div className={styles.mockCtaPrimary} style={{ background: 'linear-gradient(90deg, #10b981, #047857)' }}>Approve</div>
        <div className={styles.mockCtaPrimary} style={{ background: 'linear-gradient(90deg, #6366f1, #4338ca)' }}>Edit</div>
      </div>
      <div className={styles.mockRow}>
        {/* WHY: simulating real app CTA colors inside mockup — amber=regenerate, red=reject semantic states */}
        <div className={styles.mockCtaPrimary} style={{ background: 'linear-gradient(90deg, #f59e0b, #b45309)' }}>Regenerate</div>
        <div className={styles.mockCtaPrimary} style={{ background: 'linear-gradient(90deg, #ef4444, #991b1b)' }}>Reject</div>
      </div>
    </Frame>
  );
}

function AdminScenarioPublish() {
  return (
    <Frame label="Pool live · Scenari pubblicati" frame="desktop">
      <div className={styles.mockBriefMeta}>Tenant logotel · 18 scenari live</div>
      <div className={styles.mockGrid2}>
        <Card tag="LIVE" title="Coppia con bambini" color="#10b981" />
        <Card tag="LIVE" title="CFO scettico" color="#10b981" />
        <Card tag="LIVE" title="Decisore tecnico" color="#10b981" />
        <Card tag="LIVE" title="Boomer retired" color="#10b981" />
      </div>
      <div className={styles.mockBriefMeta}>Versioning: ogni scenario mantiene history di revisioni edit</div>
    </Frame>
  );
}

function AdminScenarioMonitor() {
  return (
    <Frame label="Pool monitoring" frame="desktop">
      <div className={styles.mockBriefMeta}>Coverage matrix · usage ultimo mese</div>
      <div className={styles.mockMiniList}>
        <span><strong style={{ color: 'var(--ws-color-text-primary)' }}>Approach</strong> · 4 scenari · 142 usi · perf media 71%</span>
        <span><strong style={{ color: 'var(--ws-color-text-primary)' }}>Discovery</strong> · 5 scenari · 198 usi · perf media 68%</span>
        <span><strong style={{ color: '#ef4444' }}>Closing hard</strong> · <em>0 scenari</em> · <em>coverage gap</em></span>
        <span><strong style={{ color: 'var(--ws-color-text-primary)' }}>Objections</strong> · 3 scenari · 87 usi · perf media 55%</span>
      </div>
      <div className={styles.mockCtaPrimary}>Genera scenari per Closing hard →</div>
    </Frame>
  );
}

/* Registry: screen-key → component */
export const MOCKUPS = {
  'coach-home-sessione': CoachHomeSessione,
  'coach-home-coach': CoachHomeCoach,
  'coach-home-library': CoachHomeLibrary,
  'coach-brief': CoachBrief,
  'coach-chat': CoachChat,
  'coach-debrief': CoachDebrief,
  'coach-score': CoachScore,
  'manager-dashboard': ManagerDashboard,
  'manager-1on1': Manager1on1,
  'manager-assign': ManagerAssign,
  'manager-roi': ManagerROI,
  'admin-wizard': AdminWizard,
  'admin-kb': AdminKB,
  'admin-library': AdminLibrary,
  'admin-compliance': AdminCompliance,
  'admin-scenario-trigger': AdminScenarioTrigger,
  'admin-scenario-candidates': AdminScenarioCandidates,
  'admin-scenario-review': AdminScenarioReview,
  'admin-scenario-publish': AdminScenarioPublish,
  'admin-scenario-monitor': AdminScenarioMonitor,
  'bg-preemit': BgPreemit,
  'bg-welfare': BgWelfare,
  'bg-audit': BgAudit,
};

export function MockupRenderer({ mockup }) {
  const Comp = MOCKUPS[mockup];
  if (!Comp) return <div className={styles.mockFallback}>mockup: {mockup}</div>;
  return <Comp />;
}
