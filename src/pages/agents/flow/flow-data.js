// 4 lane (Coach / Manager / Admin / Background) × N step
// Vedi spec §4
export const UX_LANES = [
  {
    key: 'coach',
    label: 'Coach — esperienza venditore',
    intro: "Il venditore apre l'app, sceglie un'attività quotidiana, fa roleplay e riceve il debrief. Sette passaggi, ognuno con agenti che entrano in scena come una squadra coordinata.",
    color: '#6366f1',
    steps: [
      {
        title: 'Home · La tua sessione',
        screen: 'Coach Home (tab "La tua sessione")',
        mockup: 'coach-home-sessione',
        whatHappens: "All'apertura, il sistema mostra il punteggio generale (78%, calcolato dall'ultimo Scorer disponibile) e tre attività quotidiane: una Cliente, una Offerta, una Missione. Queste tre attività vengono pre-generate al setup tenant dal Scenario Generator, che consulta il manuale del brand (KB-CLIENTE) per produrre scenari coerenti col cliente Logotel. Il Buyer Simulator pre-inizializza un personaggio per ognuna.",
        agents: ['will_sell_scenario_generator', 'will_sell_kb_tool', 'will_sell_buyer_simulator', 'will_sell_scorer'],
        sequence: [
          { agent: 'will_sell_scenario_generator', action: 'carica memorySnapshot del seller + tenant config' },
          { agent: 'will_sell_kb_tool', action: 'recupera BSIP brand del tenant (client mode, workspace_id segregato)' },
          { agent: 'will_sell_scenario_generator', action: 'genera 3 attività: 1 Cliente, 1 Offerta, 1 Missione' },
          { agent: 'will_sell_buyer_simulator', action: 'pre-inizializza un personaggio per ognuna' },
          { agent: 'will_sell_scorer', action: 'fornisce punteggio storico per la barra di progresso (78%)' },
        ],
        kbUsage: { invoked: true, when: 'pre-sessione, 1x in setup tenant', mode: 'client (BSIP)' },
      },
      {
        title: 'Home · Il tuo Coach (FreeChat)',
        screen: 'Coach Home (tab "Il tuo Coach")',
        mockup: 'coach-home-coach',
        whatHappens: "Stato CONFESSIONALE della state machine. Il seller fa una domanda libera ('Come gestire un buyer scettico sul prezzo?'). L'Orchestrator (codice JS) instrada al Leader Coach (Sonnet on-demand) che decide se chiamare il manuale per grounding o rispondere con conoscenza interna. Il De-escalation Classifier (Haiku, in parallelo) monitora ogni turno.",
        agents: ['will_sell_leader_coach', 'will_sell_kb_tool', 'will_sell_deescalation_classifier'],
        sequence: [
          { agent: 'will_sell_leader_coach', action: 'riceve domanda, valuta se serve KB' },
          { agent: 'will_sell_kb_tool', action: 'on-demand: recupera chunks methodology (F00 boost)' },
          { agent: 'will_sell_leader_coach', action: 'sintetizza nella risposta narrativa Mentor' },
          { agent: 'will_sell_deescalation_classifier', action: 'monitora il turno in parallelo (Haiku, <200ms)' },
        ],
        kbUsage: { invoked: 'variable', when: 'per conversazione, on-demand', mode: 'methodology + opzionale client' },
      },
      {
        title: 'Home · I tuoi allenamenti (Library)',
        screen: 'Coach Home (tab "I tuoi allenamenti")',
        mockup: 'coach-home-library',
        whatHappens: 'Catalogo scenari del tenant. Lo Scenario Generator ha pre-popolato la libreria al setup. I filter pills (Tutti / Cliente / Offerta / Missione) filtrano client-side. Click su una card apre il Brief dello scenario.',
        agents: ['will_sell_scenario_generator'],
        sequence: [
          { agent: 'will_sell_scenario_generator', action: 'pre-gen library cohort al setup tenant (offline)' },
          { agent: '_ui_', action: 'filtri client-side, no LLM al runtime' },
        ],
        kbUsage: { invoked: false, when: 'già usata in pre-gen', mode: 'n/a in vista' },
      },
      {
        title: 'Brief — pre-sessione',
        screen: 'Coach Brief',
        mockup: 'coach-brief',
        whatHappens: "Subito dopo 'Inizia'. Lo scenario JSON completo (description + objective + manager_guidance + rules_of_the_game) viene mostrato. Il Leader Coach (Sonnet burst, 1 chiamata) saluta in modalità Mentor. Se è il Day 1 del seller (memorySnapshot=null), attiva ONBOARDING FIRST ACCESS: presentazione brand Will Sell in 2 frasi + 1 domanda di calibrazione.",
        agents: ['will_sell_leader_coach', 'will_sell_scenario_generator'],
        sequence: [
          { agent: 'will_sell_scenario_generator', action: 'fornisce scenario JSON al frontend' },
          { agent: 'will_sell_leader_coach', action: 'saluta in Mentor; se Day 1 → ONBOARDING FIRST ACCESS' },
        ],
        kbUsage: { invoked: false, when: 'già usata in pre-gen dello scenario', mode: 'n/a' },
      },
      {
        title: 'Chat — roleplay turn-by-turn',
        screen: 'Coach Chat',
        mockup: 'coach-chat',
        whatHappens: "Stato ROLEPLAY. Ogni turno del seller passa al Buyer Simulator (Haiku, 30-80 parole, in personaggio). Il De-escalation Classifier (Haiku, async parallelo, <200ms) aggiorna deescalationLevel. Se il seller chiede hint inline → un Circle Specialist (Haiku) della fase corrente risponde. Se chiede 'qual è il principio Will Sell qui?' → Leader Coach (Sonnet) chiama KB Tool. Compliance Validator (Haiku) gira pre-emission su ogni output.",
        agents: [
          'will_sell_buyer_simulator', 'will_sell_leader_coach',
          'will_sell_circle_APPROACH', 'will_sell_circle_DISCOVERY', 'will_sell_circle_PRESENTATION',
          'will_sell_circle_OBJECTIONS', 'will_sell_circle_CLOSING',
          'will_sell_kb_tool', 'will_sell_deescalation_classifier', 'will_sell_compliance_validator',
        ],
        sequence: [
          { agent: '_user_', action: 'seller scrive testo' },
          { agent: '_orchestrator_', action: 'codice JS scrive in SessionState.transcript' },
          { agent: 'will_sell_deescalation_classifier', action: 'parallel async: aggiorna deescalationLevel' },
          { agent: 'will_sell_buyer_simulator', action: 'risponde in personaggio (Haiku, ogni turno)' },
          { agent: 'will_sell_compliance_validator', action: 'pre-emit: pass | warn | block' },
          { agent: '_ui_', action: 'rende turno al seller' },
        ],
        kbUsage: { invoked: 'variable', when: 'on-demand HELP_OFFER', mode: 'methodology (F00 boost)' },
      },
      {
        title: 'Debrief — feedback narrativo',
        screen: 'Coach Debrief',
        mockup: 'coach-debrief',
        whatHappens: "Stato SCORE → DEBRIEF. Offline post-sessione. Lo Scorer (Sonnet, 1 chiamata) analizza il transcript: 6 dimensioni Selling Circle + brand alignment + business signals + manager_tags. Su L3 detected applica payload minimization automatico. Il Coach Feedback (Sonnet, 1 chiamata) produce feedback narrativo DUAL adattato a seller_experience. Se sessione assegnata dal manager → manager_talking_points companion.",
        agents: ['will_sell_scorer', 'will_sell_coach_feedback', 'will_sell_compliance_validator'],
        sequence: [
          { agent: 'will_sell_scorer', action: 'offline 1x: analizza transcript, produce JSON 6-dim' },
          { agent: 'will_sell_coach_feedback', action: 'offline 1x: produce debrief narrativo' },
          { agent: 'will_sell_compliance_validator', action: 'pre-emit: verifica payload' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
      {
        title: 'Score — dettaglio metriche',
        screen: 'Coach Score',
        mockup: 'coach-score',
        whatHappens: "Visualizza i 6 score + brand_alignment al seller. Highlight moments cliccabili. Trend learning_velocity vs sessioni passate. Se cohort_size sufficiente nel tenant → il ROI Estimator (batch mensile) mostra impatto stimato team.",
        agents: ['will_sell_scorer', 'will_sell_roi_estimator'],
        sequence: [
          { agent: 'will_sell_scorer', action: 'storage: i 6 score della sessione corrente + storico' },
          { agent: 'will_sell_roi_estimator', action: 'batch mensile: cohort metrics per team panel' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
    ],
  },

  // === LANE 2 — Manager Console ===
  {
    key: 'manager',
    label: 'Manager Console',
    intro: 'Il sales manager apre il cruscotto settimanale, prepara un 1:1, assegna uno scenario mirato, controlla il ROI mensile. Ogni vista è costruita da uno o più agenti dedicati al rollup team.',
    color: '#ec4899',
    steps: [
      {
        title: 'Dashboard team',
        screen: 'Manager · Dashboard',
        mockup: 'manager-dashboard',
        whatHappens: 'Apertura settimanale. Il Team Aggregator (Sonnet batch settimanale) consolida N JSON score in team_leaderboard + coaching_pipeline + auto_triggered_fallbacks + team_signals. Il count welfare_flagged è aggregato anonimo (mai identità seller).',
        agents: ['will_sell_team_aggregator', 'will_sell_scorer'],
        sequence: [
          { agent: 'will_sell_scorer', action: 'storage: N score JSON dei seller del team' },
          { agent: 'will_sell_team_aggregator', action: 'batch settimanale: consolida + auto-fallbacks' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
      {
        title: '1:1 prep',
        screen: 'Manager · 1:1 prep',
        mockup: 'manager-1on1',
        whatHappens: "Per il seller scelto, aggrega gli ultimi N manager_talking_points dal Coach Feedback. Mostra trend + dimensione più debole + scenario suggerito dal coaching_pipeline.",
        agents: ['will_sell_coach_feedback', 'will_sell_team_aggregator'],
        sequence: [
          { agent: 'will_sell_coach_feedback', action: 'storage: talking_points companion per N sessioni' },
          { agent: 'will_sell_team_aggregator', action: 'storage: recommended_action + suggested_resource' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
      {
        title: 'Assegna scenario',
        screen: 'Manager · Assegna scenario',
        mockup: 'manager-assign',
        whatHappens: 'Wizard di assegnazione. Lo Scenario Generator (Sonnet, 1x) riceve manager_notes/focus/target_micro_behaviors/assignment_metadata. Applica difficulty×experience matrix. Restituisce scenario JSON con manager_guidance + assignment block. Compliance Validator (Haiku) verifica pre-pubblicazione.',
        agents: ['will_sell_scenario_generator', 'will_sell_kb_tool', 'will_sell_compliance_validator'],
        sequence: [
          { agent: 'will_sell_scenario_generator', action: 'on-demand: riceve manager input + applica constraints' },
          { agent: 'will_sell_kb_tool', action: 'client mode: BSIP brand del tenant' },
          { agent: 'will_sell_compliance_validator', action: 'verifica scenario pre-pubblicazione' },
        ],
        kbUsage: { invoked: true, when: '1x per assegnazione', mode: 'client (BSIP)' },
      },
      {
        title: 'ROI page',
        screen: 'Manager · ROI',
        mockup: 'manager-roi',
        whatHappens: 'Apertura mensile / QBR. Il ROI Estimator (Sonnet batch mensile) aggrega team_aggregated_data + tenant_context. Produce summary_metrics + narrative + confidence honest.',
        agents: ['will_sell_roi_estimator', 'will_sell_team_aggregator'],
        sequence: [
          { agent: 'will_sell_team_aggregator', action: 'storage: cohort aggregates' },
          { agent: 'will_sell_roi_estimator', action: 'batch mensile: produce narrative + confidence' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
    ],
  },

  // === LANE 3 — Admin Onboarding ===
  {
    key: 'admin',
    label: 'Admin Onboarding',
    intro: "L'admin del tenant configura identità, BSIP, offerta, guardrail, profili cliente, team. Carica i materiali del cliente nella knowledge base segregata. Genera la libreria scenari iniziale.",
    color: '#14b8a6',
    steps: [
      {
        title: 'Wizard A1-A7',
        screen: 'Admin · Onboarding wizard',
        mockup: 'admin-wizard',
        whatHappens: 'Configurazione step-by-step di identità tenant + BSIP + offerta + guardrail commerciali + profili cliente + team. Output: tenant_config consumato da tutti gli agenti runtime.',
        agents: [],
        sequence: [
          { agent: '_ui_', action: 'wizard 7 step, no LLM al runtime' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
      {
        title: 'KB upload',
        screen: 'Admin · KB upload',
        mockup: 'admin-kb',
        whatHappens: "L'admin carica materiale cliente (BSIP, donts, commercial challenges). I chunks vengono indicizzati con workspace_id segregato per tenant isolation.",
        agents: ['will_sell_kb_tool'],
        sequence: [
          { agent: 'will_sell_kb_tool', action: "indexing pipeline (no LLM all'upload, embedding offline)" },
        ],
        kbUsage: { invoked: true, when: 'indexing offline', mode: 'client (segregato per tenant)' },
      },
      {
        title: 'Scenario library',
        screen: 'Admin · Scenario library',
        mockup: 'admin-library',
        whatHappens: 'Lo Scenario Generator (Sonnet batch, N chiamate) pre-popola template per BSIP+offerta del tenant. Ogni scenario passa per il Compliance Validator (Haiku) prima della pubblicazione.',
        agents: ['will_sell_scenario_generator', 'will_sell_compliance_validator'],
        sequence: [
          { agent: 'will_sell_scenario_generator', action: 'batch N: genera scenari per cohort tenant' },
          { agent: 'will_sell_compliance_validator', action: 'verifica ogni scenario pre-pubblicazione' },
        ],
        kbUsage: { invoked: true, when: 'N volte in batch', mode: 'client (BSIP)' },
      },
      {
        title: 'Compliance dashboard',
        screen: 'Admin · Compliance',
        mockup: 'admin-compliance',
        whatHappens: 'Statistiche violation_type + auto_remediated rate + audit_trail per DPO.',
        agents: ['will_sell_compliance_validator'],
        sequence: [
          { agent: 'will_sell_compliance_validator', action: 'storage: audit log con violation type' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
    ],
  },

  // === LANE 3.5 — Scenario governance (manager + admin pipeline) ===
  {
    key: 'scenario-governance',
    label: 'Scenario governance — generazione & supervisione',
    intro: "Il pool delle missioni e degli scenari live non nasce da solo: viene generato in batch dall'AI, ogni candidato passa il compliance check, e il Sales Manager fa review prima della pubblicazione. Cinque fasi che gestiscono il ciclo di vita degli scenari nel tenant.",
    color: '#14b8a6',
    steps: [
      {
        title: 'Trigger generazione',
        screen: 'Admin / Manager · Trigger generation',
        mockup: 'admin-scenario-trigger',
        whatHappens: 'Manager o admin lanciano una generazione mirata: focus phase del Selling Circle, range difficoltà, volume target, persona buyer type. Oppure il sistema gira batch periodico (settimanale/mensile) auto-trigger.',
        agents: ['will_sell_scenario_generator'],
        sequence: [
          { agent: '_ui_', action: "manager configura: focus phase, difficoltà, volume target" },
          { agent: 'will_sell_scenario_generator', action: 'riceve trigger + tenant config + BSIP attuale' },
        ],
        kbUsage: { invoked: false, when: 'al prossimo step', mode: 'n/a' },
      },
      {
        title: 'AI generation batch',
        screen: 'Admin · Candidati in generazione',
        mockup: 'admin-scenario-candidates',
        whatHappens: 'Lo Scenario Generator (Sonnet batch, N chiamate) produce gli scenari candidati. Per ognuno: descrizione situazione, buyer persona, obiettivo, rules of the game, manager_guidance. Il Compliance Validator (Haiku) verifica ciascuno pre-pubblicazione (brand donts, PII, max_discount).',
        agents: ['will_sell_scenario_generator', 'will_sell_kb_tool', 'will_sell_compliance_validator'],
        sequence: [
          { agent: 'will_sell_kb_tool', action: 'client mode: recupera BSIP brand del tenant' },
          { agent: 'will_sell_scenario_generator', action: 'batch N chiamate: genera scenari coerenti con BSIP + offerta' },
          { agent: 'will_sell_compliance_validator', action: 'verifica ogni candidato (auto-remediate o flag warn/block)' },
        ],
        kbUsage: { invoked: true, when: 'N volte (1 per scenario)', mode: 'client (BSIP)' },
      },
      {
        title: 'Manager review',
        screen: 'Manager · Scenario review queue',
        mockup: 'admin-scenario-review',
        whatHappens: 'Il Sales Manager apre la review queue. Per ogni scenario candidato: legge descrizione + manager_guidance, può approve / reject / edit (correggere field) / re-generate (chiede al Scenario Generator un\'altra versione). I rejected vanno in cestino, gli edited tornano in compliance check.',
        agents: ['will_sell_scenario_generator', 'will_sell_compliance_validator'],
        sequence: [
          { agent: '_ui_', action: 'manager apre queue, vede card per ogni candidato' },
          { agent: '_user_', action: 'manager decide: approve | reject | edit | regenerate' },
          { agent: 'will_sell_scenario_generator', action: 're-generate (se richiesto): produce variante' },
          { agent: 'will_sell_compliance_validator', action: 're-check su edit / regenerate' },
        ],
        kbUsage: { invoked: 'variable', when: 'su regenerate', mode: 'client' },
      },
      {
        title: 'Publishing al pool',
        screen: 'Manager · Pool live scenari',
        mockup: 'admin-scenario-publish',
        whatHappens: "Solo gli scenari approved entrano nel pool live disponibile per i seller (Library Coach Home) e per le missioni auto-assigned (sequenza B). Ogni scenario ha workspace_id segregato per tenant. Versioning: revisioni edit mantengono history.",
        agents: ['will_sell_scenario_generator'],
        sequence: [
          { agent: 'will_sell_scenario_generator', action: 'storage: scenario_state = published, write to tenant pool' },
          { agent: '_ui_', action: 'pool live aggiornato; missioni auto-assign pescano da qui' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
      {
        title: 'Monitoring & coverage',
        screen: 'Manager · Pool monitoring',
        mockup: 'admin-scenario-monitor',
        whatHappens: 'Dashboard usage: quanti seller usano ogni scenario, performance media, scenari morti (low usage), coverage gap (es. nessuna missione approved per fase Closing hard). Da qui il manager rilancia generazione mirata sulle gap rilevate.',
        agents: ['will_sell_team_aggregator', 'will_sell_scorer'],
        sequence: [
          { agent: 'will_sell_scorer', action: 'storage: punteggi per scenario_id' },
          { agent: 'will_sell_team_aggregator', action: 'batch: aggregati usage + performance per scenario + coverage matrix' },
          { agent: '_ui_', action: 'manager vede dashboard + CTA "Genera più scenari su Closing hard"' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
    ],
  },

  // === LANE 4 — Background & Governance ===
  {
    key: 'background',
    label: 'Background & Governance',
    intro: 'Due agenti girano sempre in linea o in parallelo a ogni operazione, a tutela di compliance brand/PII/tenant e welfare del venditore. Producono log separati accessibili solo a HR/DPO.',
    color: '#ef4444',
    steps: [
      {
        title: 'Pre-emission check',
        screen: 'In linea su ogni output AI',
        mockup: 'bg-preemit',
        whatHappens: 'Su ogni payload AI prodotto da qualunque agente, prima del rendering: il Compliance Validator (Haiku, <300ms) emette validation_status pass / warn / block + violations + audit_trail_id. I check sono deterministici (PII regex, enum, tenant_id match).',
        agents: ['will_sell_compliance_validator'],
        sequence: [
          { agent: 'will_sell_compliance_validator', action: 'pre-emit check ogni payload AI' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
      {
        title: 'Welfare monitor',
        screen: 'Async parallel ogni turno seller',
        mockup: 'bg-welfare',
        whatHappens: 'In ROLEPLAY e CONFESSIONALE: il De-escalation Classifier (Haiku, <200ms) classifica L0-L3 ogni turno. Su L3 emette deescalation_L3_event anonimizzato (no testo letterale del turno) su canale welfare_audit_log separato.',
        agents: ['will_sell_deescalation_classifier'],
        sequence: [
          { agent: 'will_sell_deescalation_classifier', action: 'parallel: classifier L0-L3' },
          { agent: 'will_sell_deescalation_classifier', action: 'su L3: scrive su welfare_audit_log (no transcript condiviso)' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
      {
        title: 'Audit log',
        screen: 'DPO portal (futuro)',
        mockup: 'bg-audit',
        whatHappens: 'Export full compliance_audit_log + welfare_audit_log per audit periodico DPO. Retention configurabile per tenant.',
        agents: ['will_sell_compliance_validator', 'will_sell_deescalation_classifier'],
        sequence: [
          { agent: 'will_sell_compliance_validator', action: 'storage: audit trail entries' },
          { agent: 'will_sell_deescalation_classifier', action: 'storage: welfare audit entries (HR-only)' },
        ],
        kbUsage: { invoked: false, when: 'n/a', mode: 'n/a' },
      },
    ],
  },
];
