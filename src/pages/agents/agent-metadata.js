// Metadata UI per ogni agente del Sistema Agentico Will Sell.
//
// Questi dati sono **interfaccia di navigazione** — non vivono nei file .md degli agenti.
// I file .md contengono SOLO il metaprompt operativo (RUOLO/INPUT/OUTPUT/VINCOLI/...).
// Ogni agente qui ha campi narrativi:
//
//   - role_short:   1 riga, sotto-titolo della card
//   - pitch:        paragrafo 3-5 frasi "perché esiste, cosa risolve"
//   - evolution:    array [{iter, change}] timeline iter-001 → iter-N
//   - ux:           array [{where, when, role}] touchpoints reali nel prodotto
//   - kb_usage:     'never' | 'pre-session' | 'on-demand' | 'indexing'
//   - cost_pattern: 'every-turn-haiku' | 'burst-sonnet' | 'offline-sonnet' |
//                   'batch-sonnet' | 'async-parallel-haiku' | 'pre-emit-haiku' |
//                   'codice-no-llm' | 'indexing-pipeline'

import {
  Target, Drama, Clapperboard, BarChart3, MessageSquare,
  DoorOpen, Search, Gift, Swords, Flag,
  Library, ShieldAlert, Users, Wallet, CheckCircle2,
} from 'lucide-react';

export const AGENT_META = {
  will_sell_leader_coach: {
    icon: Target,
    group: 'orchestrator',
    label: 'Leader Coach',
    color: '#6366f1',
    role_short: 'Orchestrator conversazionale DUAL (Mentor / Challenger). Sonnet burst, no every-turn.',
    kb_usage: 'on-demand',
    cost_pattern: 'burst-sonnet',
    pitch: "Agente conversazionale che guida il venditore DENTRO la sessione di roleplay. È il differenziatore esperienziale rispetto a un LMS: mentre Highspot e Allego mostrano slide e quiz, il Leader Coach parla col seller mentre fa il roleplay, alternando dinamicamente Mentor (caldo, OARS-style, validante) e Challenger (provocatorio, dati alla mano). Cita per nome il framework proprietario Will Sell (Selling Circle, Metodo A.C.T., Customer Sales Excellence) in ogni feedback. Invocato in burst — non ad ogni turno: Brief intro, hint on-demand, Debrief.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap template §5.5 + DUAL Mentor/Challenger + de-escalation L1-L3' },
      { iter: 'iter-002', change: 'TODO inline aggiunto su priorità Challenger vs deescalation' },
      { iter: 'iter-003', change: '+sezione FRAMEWORK WILL SELL (CSE + A.C.T.) come brand asset; +ONBOARDING FIRST ACCESS protocol; +VINCOLO JUNIOR (Challenger sospeso se experience=junior + <10 sessioni); +REGOLA ASSOLUTA deescalationLevel PRIMA di Challenger; +clarification "burst" model partitioning' },
      { iter: 'iter-006', change: '+VINCOLO SENIOR (Challenger DEFAULT per senior 5+ sessions) + onboarding fallback junior senza deal + VINCOLI PRIVACY memorySnapshot GDPR Art. 17 (oblio) + framework_citation_event tracking (M-LC-01..04)' },
      { iter: 'iter-008', change: 'R-006-09 citation_verbatim_only enforcement caller-side (chunk KB con citation_verbatim_only=true → cita verbatim tra virgolette, no parafrasi)' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: "Il seller, durante una trattativa col buyer simulato, chiede un suggerimento al coach (es. 'come dovrei rispondere a questa obiezione?').",
        role: "Risponde in modalità Mentor (caldo, validante) di default. Passa a Challenger (provocatorio, dati alla mano) solo se il livello del seller lo regge e il contesto lo richiede. Sospende automaticamente Challenger se il De-escalation Classifier rileva disagio o se il seller è junior con meno di 10 sessioni.",
      },
      {
        where: 'Brief della prima sessione · Coach Home',
        when: "È il Day 1 del seller (memorySnapshot vuoto): l'utente entra per la prima volta nell'app e apre il primo scenario.",
        role: "Esegue l'ONBOARDING FIRST ACCESS: presenta il brand Will Sell in 2 frasi, chiede una domanda di calibrazione del seller (esperienza, ruolo, settore), e prepara uno scenario base coerente con la risposta.",
      },
      {
        where: 'Debrief post-sessione · Coach Debrief',
        when: 'La sessione di roleplay è terminata e il transcript è chiuso.',
        role: "Saluta il seller con un messaggio in stile Mentor che chiude la sessione, e passa la palla al Coach Feedback per il debrief narrativo strutturato.",
      },
      {
        where: 'Chat libera col Coach · Confessionale',
        when: "Il seller apre il coach fuori da un roleplay — per preparare una vendita reale o analizzare una trattativa appena conclusa.",
        role: "Dialoga in modalità Mentor (ascolta, riformula) e fa Challenger sulle assunzioni del seller. Se serve grounding metodologico chiama il KB Tool on-demand. Può suggerire una missione tra quelle approved per allenare la lacuna emersa.",
      },
    ],
  },

  will_sell_buyer_simulator: {
    icon: Drama,
    group: 'orchestrator',
    label: 'Buyer Simulator',
    color: '#8b5cf6',
    role_short: 'Compratore AI simulato — palestra realistica enterprise. Haiku, ogni turno.',
    kb_usage: 'never',
    cost_pattern: 'every-turn-haiku',
    pitch: "Impersonifica il compratore in ogni roleplay. È il cuore della verosimiglianza: se il buyer è caricaturale, il training è innocuo. Will Sell consuma due cataloghi proprietari per renderlo credibile — 21 micro_behaviors (di cui 5 adversarial tactic e 6 pattern enterprise come silent_executive, reverse_pitch, ghost_and_reappear) e 10 archetipi (CFO bancario, Procurement hardball, Founder italiano) con DMU map completo. È l'unico simulatore del mercato dedicato al riconoscimento di tattiche di pressione negoziale.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.1 — Haiku 4.5 per latency low, vincolo personaggio sempre' },
      { iter: 'iter-002', change: 'PII GUARDRAIL + MICRO_BEHAVIORS — IMPATTO COMPORTAMENTALE sezione' },
      { iter: 'iter-003', change: 'Lista hardcoded v1 → riferimento dinamico catalogo v2; +sezione behavioral hint per archetipi enterprise (organizational_friction cues)' },
      { iter: 'iter-006', change: 'NEW evolution (file non toccato iter-001..005). +ENGAGEMENT DRIFT scala interna (high→low→disengaged) + ARCHETYPE LEXICAL SIGNATURE 6 archetipi + PII GUARDRAIL asymmetry fix (no PII richiesta al seller) + COMBO PRIORITY adversarial (max 1/turno) + buyer_engagement_signal in HANDOFF (C-01..03 + N-02 + N-08)' },
      { iter: 'iter-008', change: 'R-006-01 reverse_pitch ghost ID → price_anchor_aggressive nel COMBO PRIORITY + nota carryover iter-009; R-006-05 ENGAGEMENT DRIFT recovery path (low→medium con seller implicative question); R-006-06 LEXICAL SIGNATURE consistency rule cross-turno (≥1 termine ogni 2 turni); R-006-12 buyer_engagement_signal VINCOLO emit (solo su cambio stato o ready_to_close/lost_deal)' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: "A ogni turno del buyer simulato durante un roleplay attivo (stato ROLEPLAY della state machine).",
        role: "Risponde 'in personaggio' in italiano, 30-80 parole, mantenendo il ruolo del buyer per tutta la sessione. Non rompe mai la quarta parete: anche se il seller chiede esplicitamente di uscire dal roleplay, il buyer resta in scena.",
      },
      {
        where: 'Assegnazione scenario · Manager Console',
        when: "Il manager assegna al seller uno scenario con archetipo specifico (es. 'CFO scettico', 'Procurement hardball') e micro_behaviors selezionati.",
        role: "Adotta l'archetipo specificato per quella sessione, attivando i micro_behaviors richiesti (es. silent_executive, false_urgency). Lo stile, le obiezioni e la friction organizzativa simulata variano di conseguenza.",
      },
    ],
  },

  will_sell_scenario_generator: {
    icon: Clapperboard,
    group: 'orchestrator',
    label: 'Scenario Generator',
    color: '#3b82f6',
    role_short: 'Fabbrica scenari roleplay calibrati su seller + manager. Sonnet, pre-sessione e batch.',
    kb_usage: 'pre-session',
    cost_pattern: 'batch-sonnet',
    pitch: "Genera scenari di roleplay su misura del seller specifico. Riceve dati cliente (offerta, BSIP, guardrail), esperienza seller, score storici, fasi critiche dell'offerta e — quando il manager assegna — anche le sue indicazioni (manager_notes, focus_dimensions, target_micro_behaviors, assignment_metadata). Restituisce JSON completo con title, description, objective, difficulty, archetypes, micro_behaviors, rules_of_the_game, preview dialogue, manager_guidance e learning_kpi_target.",
    evolution: [
      { iter: 'iter-001', change: 'Template §5.5 con output JSON' },
      { iter: 'iter-002', change: '+INPUT manager bloc (manager_notes/focus/target_micro_behaviors/assignment) +OUTPUT manager_guidance + learning_kpi_target + assignment block' },
      { iter: 'iter-003', change: '+CONSTRAINTS difficulty×experience matrix (base vieta archetipi enterprise + adversarial); +VALIDATION RULES combo archetype×micro_behavior (risk_averse_cfo NON compatibile con false_urgency, etc.)' },
      { iter: 'iter-004', change: '+VARIANZA senior 10+ committee (forza buyer_composition=committee 1/3 scenari per senior in DMU navigation); +seller_briefing (phase_focus + guide_questions + not_evaluated, visibile solo al venditore se difficulty=base AND junior); +dmu_evolution dinamico (committee che cambia tra call, MUST per difficulty=advanced); +manager_notes PII sanitization GDPR; +BSIP starter templates banking/utilities/manifatturiero (M-SG-01..05)' },
      { iter: 'iter-006', change: 'R-02 seller_briefing OBBLIGATORIO (no più opzionale) + esempi guide_questions inline' },
      { iter: 'iter-008', change: 'dmu_evolution obbligatorio per archetipi v5 (innovation_sponsor_powerless + holding_procurement_hub) anche a difficulty=intermediate (non solo advanced) — Rationale: 5° nodo strutturale non emerge senza trigger esplicito' },
    ],
    ux: [
      {
        where: 'Home del seller · 3 attività quotidiane',
        when: "Il seller apre la app e vede le tre card 'cosa puoi fare oggi' (una Cliente, una Offerta, una Missione). Queste sono pre-generate al setup tenant.",
        role: "Costruisce le 3 attività leggendo lo storico del seller (memorySnapshot) e il manuale del brand (KB-CLIENTE per BSIP), in modo che siano coerenti col cliente Logotel e con la fase di apprendimento del seller.",
      },
      {
        where: 'Libreria allenamenti · Coach Home',
        when: "Setup del tenant: viene popolata l'intera libreria scenari del cliente al primo onboarding.",
        role: "Pre-genera in batch un cohort completo di scenari (vari archetipi, livelli di difficoltà, fasi del Selling Circle) basati su BSIP + offerta + don'ts del cliente. Ogni scenario passa per il Compliance Validator prima di entrare nel pool.",
      },
      {
        where: 'Assegnazione scenario · Manager Console',
        when: "Il manager apre il wizard 'Assegna scenario' e configura focus phase, difficoltà, target micro_behaviors, due_date.",
        role: "Produce uno scenario mandatory custom su misura per quel seller specifico. Include manager_guidance esplicito (cosa il manager si aspetta che il seller migliori) e assignment_metadata visibile al seller come 'missione del tuo manager'.",
      },
    ],
  },

  will_sell_scorer: {
    icon: BarChart3,
    group: 'scoring',
    label: 'Scorer',
    color: '#10b981',
    role_short: 'Giudice analitico 6 dimensioni + business signals. Sonnet, offline 1x post-sessione.',
    kb_usage: 'never',
    cost_pattern: 'offline-sonnet',
    pitch: "Riceve la trascrizione completa di un roleplay e produce un punteggio strutturato in 6 dimensioni (le 5 fasi del Selling Circle + Pattern Detection per tattiche avversariali), brand alignment su 5 sub-metriche, e segnali business pensati per il manager: deal_readiness_score con breakdown auditabile, manager_alert con recommended_action strutturato, manager_tags dal catalogo, learning_velocity proxy di retention. Su L3 (distress) applica payload minimization automatico (no quote letterali, solo flag welfare_flagged) per GDPR Art.9.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap JSON output 5 dim + brand alignment + donts_violations base' },
      { iter: 'iter-002', change: '+business_signals + manager_alert + manager_tags + learning_velocity (chiusura loop retention)' },
      { iter: 'iter-003', change: '+pattern_detection_score (6a dimensione, chiude disallineamento catalog↔scorer); +deal_readiness_breakdown auditabile + context=simulation_only (disambigua vs CRM); +regola L3 payload minimization (gap iter-002 chiuso)' },
      { iter: 'iter-004', change: '+dmu_coverage_score in deal_readiness_breakdown (cap 60 se DMU incomplete); +session_engagement (hint_uptake predittivo plateau); +rules_violations[] (chiude TODO Plan 3); refactor donts_violations quote→quote_hash + quote_redacted (GDPR Art. 5(1)(c)); +dimension_plateau_flags (plateau patologico singola dim); +milestone_reached + streak_count (retention UI); +coaching_tips.principle format standard; +formula discount_pressure_resistance_pct (M-S-01..08)' },
      { iter: 'iter-006', change: 'R-07 dmu_coverage_score 5 nodi per archetipi v5 (innovation_sponsor_powerless: +champion_political_cost; holding_procurement_hub: +filial_buy_in_required)' },
      { iter: 'iter-008', change: 'N-5 rule_id hash opaco rv_<SHA-256[:8]> per rules_violations[] (data minimization GDPR Art. 5(1)(c) — mapping rule_id_human custodito SOLO nel tenant_context del Compliance Validator)' },
      { iter: 'iter-010', change: 'C-009-01 +rule_label_human + description human-readable obbligatori (hash è per audit, label/desc per coach_feedback/team_aggregator — chiude GDPR Art. 22 + AI Act Art. 13). C-009-04 manager_alert.reason_category enum (performance | welfare_signal_L3_detected | welfare_signal_detected_no_log) — manager distingue performance da welfare con/senza log' },
      { iter: 'iter-012', change: 'REG-010-B fallback rules_violations se tenant_context.rules_of_the_game vuoto: emetti comunque rule_label_human (=donts_category) + description per donts_violations severity=major — no silent omission pre-bootstrap rules catalog' },
    ],
    ux: [
      {
        where: 'Debrief post-sessione · Coach Debrief',
        when: "Offline, una volta sola subito dopo che la sessione di roleplay si è chiusa.",
        role: "Analizza la trascrizione completa e produce uno score strutturato JSON con 6 dimensioni (5 fasi del Selling Circle + Pattern Detection) + brand_alignment su 5 sub-metriche + business_signals + manager_alert. È l'input sia per il Coach Feedback (debrief narrativo) sia per il Team Aggregator (rollup team).",
      },
      {
        where: 'Dashboard team · Manager Console',
        when: "Aggiornamento periodico delle metriche del team del manager (settimanale o on-demand).",
        role: "Ogni JSON di score finisce nel rollup del Team Aggregator che produce la leaderboard, la coaching pipeline e gli alert per il manager. Lo Scorer è la fonte unica di verità sulle performance.",
      },
      {
        where: 'Score dettaglio · Coach Score',
        when: "Il seller apre la pagina di dettaglio di una sessione specifica.",
        role: "I 6 score + brand_alignment vengono renderizzati come barre e radar. Il seller può cliccare highlight per saltare ai turni specifici della sessione che hanno influito sul punteggio.",
      },
    ],
  },

  will_sell_coach_feedback: {
    icon: MessageSquare,
    group: 'scoring',
    label: 'Coach Feedback',
    color: '#06b6d4',
    role_short: 'Debrief narrativo DUAL — 3 modalità per esperienza. Sonnet, offline 1x post-sessione.',
    kb_usage: 'never',
    cost_pattern: 'offline-sonnet',
    pitch: "Riceve gli output dello Scorer e produce un feedback narrativo che cambia forma in base all'esperienza del seller: modalità default (junior/intermediate, 4-5 passaggi con micro-pratica), compact_veteran (3 frasi, no scaffolding, per senior in fase stable), manager_talking_points companion (3-5 bullet per il 1:1, separati dal feedback al seller). Su L3 sospende il debrief tecnico e produce solo handoff HR.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap debrief narrativo DUAL Mentor/Challenger' },
      { iter: 'iter-002', change: '+INPUT learning_velocity/seller_experience/manager_notes; +3 modalità output (default/compact_veteran/manager_talking_points companion)' },
      { iter: 'iter-003', change: 'L3 minimization in input handling; manager_notes parafrasati come osservazione del coach (no "il tuo manager ha detto…")' },
      { iter: 'iter-003 follow-up', change: 'compact_veteran split: compact_veteran_mastery (score>=80 stable) opzionale 1 frase brand vs compact_veteran_plateau (score<70 stable) Challenger 3 frasi obbligatorio (M-09)' },
      { iter: 'iter-004', change: 'compact_veteran_mastery output OBBLIGATORIO challenge escalation (no silenzio verso senior in forma); manager_talking_points OBBLIGATORIO in tutte le modalità non-L3; micro-pratica junior OBBLIGATORIA con split offline/target; +confronto longitudinale settimana 1 vs N se total_sessions>=8 (M-CF-01..04)' },
      { iter: 'iter-006', change: 'R-01 micro-pratica junior template formalizzato [verbo][oggetto][timeframe] + R-06 consuma rules_violations[] da scorer (chain ripristinata)' },
      { iter: 'iter-008', change: 'C-2 manager_talking_points VINCOLO rule_id+turno OBBLIGATORIO se rules_violations[].severity=major (chain manager-side); C-4 longitudinal compare soglia total_sessions abbassata 8→4 (anticipare momento wow settimana 3-5)' },
      { iter: 'iter-010', change: 'C-009-01 passaggio 3: usare ESCLUSIVAMENTE description (no rule_id hash) nel feedback al seller — GDPR Art. 22 + AI Act Art. 13. manager_talking_points: rule_label_human (not hash). C-009-10 compact_veteran_plateau: se severity=major frase 3 cita description (max 4 frasi, deroga limite 3)' },
    ],
    ux: [
      {
        where: 'Debrief post-sessione · Coach Debrief',
        when: "Subito dopo che lo Scorer ha prodotto il suo JSON (catena offline una sola chiamata per sessione).",
        role: "Produce il debrief narrativo che il seller vede a video. Cambia forma in base all'esperienza: junior/intermediate riceve 4-5 passaggi con micro-pratica e scaffolding; veteran riceve compact_veteran (3 frasi, no spiegazione). In parallelo produce un companion manager_talking_points (3-5 bullet) separato, mai mostrato al seller.",
      },
      {
        where: 'Preparazione 1:1 · Manager Console',
        when: "Il manager apre la prep del 1:1 settimanale con uno dei suoi seller.",
        role: "Mostra i manager_talking_points companion estratti dalle ultime N sessioni di quel seller, sintetizzati per il colloquio. Sono pensati come spunti per il manager, non come copione: includono trend, dimensione più debole e scenario suggerito per la prossima missione.",
      },
    ],
  },

  will_sell_circle_APPROACH: {
    icon: DoorOpen,
    group: 'specialist',
    label: 'Circle · APPROACH',
    color: '#f59e0b',
    role_short: 'Specialist apertura + rapport + qualificazione iniziale. Haiku, on-demand.',
    kb_usage: 'never',
    cost_pattern: 'every-turn-haiku',
    pitch: "Uno dei 5 agenti specialisti del Selling Circle Will Sell. Il Leader Coach lo invoca on-demand quando il seller sta lavorando sulla fase di apertura e serve un hint inline, un esempio rapido o un principio Customer Sales Excellence concreto. Output max 50 parole, sempre azionabile in 1 mossa, marchiato Will Sell.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.2 Haiku 4.5 — hint/example/principle' },
      { iter: 'iter-003', change: 'Brand reference Customer Sales Excellence esplicito (no F00/F02 anonimi)' },
      { iter: 'iter-006', change: '+CONFINE APPROACH → DISCOVERY (2/3 segnali visibili) + request_type phase_completion_check (M-CIR-01)' },
      { iter: 'iter-008', change: 'R-006-09 citation_verbatim_only enforcement (chunk KB con flag=true → verbatim, no parafrasi)' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: 'Il seller sta gestendo l\'apertura di una trattativa col buyer simulato e chiede al coach un suggerimento concreto per la prima mossa.',
        role: 'Compone una singola frase azionabile (max 25 parole) che il seller può pronunciare al turno successivo, oppure richiama un principio specifico di Customer Sales Excellence pertinente al momento.',
      },
    ],
  },

  will_sell_circle_DISCOVERY: {
    icon: Search,
    group: 'specialist',
    label: 'Circle · DISCOVERY',
    color: '#f59e0b',
    role_short: 'Specialist question taxonomy Will Sell (9 tipi proprietari). Haiku, on-demand.',
    kb_usage: 'never',
    cost_pattern: 'every-turn-haiku',
    pitch: "Custodisce la question taxonomy proprietaria Will Sell — 9 tipi di domanda con nome (Implicativa, di Bisogno-Pagamento, Riepilogativa, etc.). Pedagogia: non dà la domanda perfetta pronta, suggerisce il TIPO. Per junior aggiunge esempi cloze concreti tra parentesi. È il differenziatore rispetto a generico OARS/SPIN.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.3 con question_type_recall' },
      { iter: 'iter-003', change: '+junior friendly cloze examples (deroga limite parole 25→35); brand reference Will Sell esplicito' },
      { iter: 'iter-006', change: '+QUESTION TAXONOMY WILL SELL 9 tipi placeholder (sblocca specialist, KB query carryover iter-007) + request_type taxonomy_overview (M-CIR-02)' },
      { iter: 'iter-008', change: 'R-006-02 taxonomy_overview promosso a enum INPUT (era solo nota) + R-006-03 CONFINE DISCOVERY → PRESENTATION (2/3 segnali + phase_completion_check junior) + R-006-09 citation_verbatim_only enforcement' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: 'Il seller è nella fase di scoperta dei bisogni e si blocca, oppure chiede esplicitamente "che domanda potrei fare adesso?".',
        role: "Suggerisce 2-3 tipi di domanda della taxonomy Will Sell (es. Implicativa, Bisogno-Pagamento, Riepilogativa) pertinenti al contesto. Per seller junior aggiunge anche esempi cloze già pronti da adattare.",
      },
    ],
  },

  will_sell_circle_PRESENTATION: {
    icon: Gift,
    group: 'specialist',
    label: 'Circle · PRESENTATION',
    color: '#f59e0b',
    role_short: 'Specialist framework CVB + motivational lever. Haiku, on-demand.',
    kb_usage: 'never',
    cost_pattern: 'every-turn-haiku',
    pitch: "Esperto del framework CVB Will Sell (Caratteristica → Vantaggio → Beneficio) declinato sul motivational_lever del buyer (hunt/self/tribe). Rimappa caratteristiche in benefici personalizzati per il buyer specifico nella sessione corrente. Vietato linguaggio markeghese generico.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.4 con cvb_remap' },
      { iter: 'iter-003', change: 'Brand reference Will Sell esplicito' },
      { iter: 'iter-006', change: '+esempi CVB completi C-V-B per motivational_lever hunt/self/tribe (M-CIR-05)' },
      { iter: 'iter-008', change: 'R-006-03 CONFINE PRESENTATION → OBJECTIONS (2/3 segnali + phase_completion_check junior) + R-006-09 citation_verbatim_only enforcement' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: 'Il seller sta presentando l\'offerta al buyer e chiede aiuto per declinare una caratteristica del prodotto in beneficio personalizzato.',
        role: "Produce un esempio concreto di rimappatura caratteristica → vantaggio → beneficio, calibrato sul motivational lever del buyer specifico nella sessione (hunt, self, tribe). Niente linguaggio markeghese generico.",
      },
    ],
  },

  will_sell_circle_OBJECTIONS: {
    icon: Swords,
    group: 'specialist',
    label: 'Circle · OBJECTIONS',
    color: '#f59e0b',
    role_short: 'Specialist Metodo A.C.T. proprietario. Haiku, on-demand.',
    kb_usage: 'never',
    cost_pattern: 'every-turn-haiku',
    pitch: "Custode del Metodo A.C.T. (Acknowledge → Clarify → Transform) — il framework di gestione obiezioni proprietario Will Sell. Riceve l'obiezione + classificazione (rational/emotional/stalling/pricing/trust) e produce una mossa concreta nella fase A, C o T. Su cascata stalling+bluff attiva pattern_break: una domanda implicativa meta-obiezione che rompe il loop invece di un altro A.C.T. step.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.5 con request_type=act_step + hint' },
      { iter: 'iter-003', change: '+request_type=pattern_break per cascata obiezioni stalling+bluff (gap M-10 veteran); brand reference esplicito (Selling Circle OBJECTIONS / A.C.T. Step…)' },
      { iter: 'iter-006', change: '+organizational objection_type (no A.C.T. immediato, nurturing plan posticipato, cross-ref political_timing_block) (M-CIR-04)' },
      { iter: 'iter-008', change: 'N-3 organizational_bluff_check (domanda di verifica per distinguere bluff da blocco reale) + R-006-03 CONFINE OBJECTIONS → CLOSING (2/3 segnali + phase_completion_check junior) + R-006-09 citation_verbatim_only enforcement' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: "Il buyer ha sollevato un'obiezione e il seller chiede aiuto al coach su come applicare il Metodo A.C.T.",
        role: "Indica una mossa concreta nello step richiesto (Acknowledge: come riconoscere l'obiezione senza cedere; Clarify: che domanda fare per capire la radice; Transform: come riformulare la prospettiva del buyer).",
      },
      {
        where: 'Sessione roleplay · Coach Chat',
        when: "Il buyer continua a sollevare obiezioni a catena (>=2 risolte senza che la trattativa avanzi) — sintomo di stalling o bluffing.",
        role: "Attiva il modo pattern_break: invece di un altro A.C.T. step, propone una domanda implicativa meta-obiezione che rompe il loop e riporta il buyer al merito della trattativa.",
      },
    ],
  },

  will_sell_circle_CLOSING: {
    icon: Flag,
    group: 'specialist',
    label: 'Circle · CLOSING',
    color: '#f59e0b',
    role_short: 'Specialist urgenza naturale + next step misurabile. Haiku, on-demand.',
    kb_usage: 'never',
    cost_pattern: 'every-turn-haiku',
    pitch: "Custode dell'urgenza naturale — opposto della pressione artificiale ('dobbiamo firmare oggi'). Produce hint per next_step misurabili e urgency_check (valuta se l'urgenza che il seller sta usando è naturale o forzata). Vincoli: mai chiusura aggressiva, mai sconto come unica leva, sempre next step temporalmente definito.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.6 con next_step + urgency_check' },
      { iter: 'iter-003', change: 'Brand reference Will Sell esplicito; vincolo rispetto guardrail KB-CLIENTE su sconto max' },
      { iter: 'iter-006', change: '+champion_enablement request_type (attivabile su buyer_composition=committee, gestione dmu_evolution stakeholder emergente) (M-CIR-03)' },
      { iter: 'iter-008', change: 'R-006-10 champion_enablement guard buyer_composition=single (fallback testuale, no output) + R-006-03 CONFINE CLOSING → fine sessione (3/3 segnali next_step + champion + commitment) + R-006-09 citation_verbatim_only enforcement' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: "Il seller è nella fase di chiusura e chiede aiuto su come fissare il prossimo passo, oppure quando il coach rileva che sta forzando un'urgenza artificiale ('dobbiamo firmare oggi').",
        role: "Suggerisce un next step temporalmente definito e misurabile (es. 'follow-up giovedì 14:00 con preventivo strutturato'), oppure valida l'urgenza naturale rispetto a quella forzata. Niente sconto come unica leva, niente chiusura aggressiva.",
      },
    ],
  },

  will_sell_kb_tool: {
    icon: Library,
    group: 'data',
    label: 'KB Tool',
    color: '#14b8a6',
    role_short: 'RAG retrieval KB-METODO + KB-CLIENTE multi-tenant. Sonnet on-demand, max 1-3/sessione.',
    kb_usage: 'on-demand',
    cost_pattern: 'burst-sonnet',
    pitch: "Motore di retrieval del sistema Will Sell — accede a due basi distinte: KB-METODO (conoscenza Will Sell proprietaria, comune a tutti i tenant) e KB-CLIENTE (BSIP, donts, sfide vendita del singolo cliente, strettamente isolata per workspace). Codifica come guardrail-fallback la tenant isolation rule: in client mode SOLO chunks del workspace_id, MAI cross-tenant. F00 boost obbligatorio sui chunks della costituzione del metodo.",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.7 — RAG retrieval con F00 boost' },
      { iter: 'iter-002', change: 'Identificato gap tenant isolation come blocker compliance DPO' },
      { iter: 'iter-003', change: '+sezione TENANT ISOLATION RULES (gap iter-002 chiuso); +citation chain-of-custody; vincolo VINCOLI 0-chunks-on-doubt; trigger esplicito on-demand max 1-3 per sessione' },
      { iter: 'iter-006', change: '+chunk_type enum (methodology/regulatory_reference/case_study/product_info/best_practice) + hallucination guardrail regulatory (score>=0.85 + source_document_id + citation_verbatim_only) + kb_readiness_status ready/partial/empty per onboarding (C-07..08)' },
    ],
    ux: [
      {
        where: 'Pre-generation scenari · invocato dallo Scenario Generator',
        when: "Setup di un nuovo tenant o batch periodico di generazione scenari.",
        role: "Su richiesta dello Scenario Generator, recupera i chunks BSIP brand del cliente in client mode (workspace_id segregato) per costruire scenari coerenti con il brand specifico.",
      },
      {
        where: 'Sessione roleplay · Coach Chat (HELP_OFFER)',
        when: "Il seller chiede esplicitamente al coach un principio Will Sell ('qual è il principio del Metodo A.C.T. qui?').",
        role: "Recupera chunks dal manuale Will Sell (mode methodology) con boost di priorità sulla F00 (Costituzione del metodo). Massimo 1-3 chiamate per sessione di roleplay — la KB non è chiamata a ogni turno.",
      },
      {
        where: 'Chat libera col Coach · Confessionale',
        when: "Durante una conversazione 1:1 col Coach (no roleplay), il seller chiede dettaglio sul metodo o sull'offerta del proprio brand.",
        role: "Recupera chunks methodology (KB-METODO) o both (anche KB-CLIENTE) a seconda della domanda. Il numero di chiamate è variabile, deciso dal Leader Coach turno per turno.",
      },
      {
        where: 'Upload materiali · Admin · KB upload',
        when: "L'admin del tenant carica un nuovo PDF/DOCX/MD nella knowledge base del cliente.",
        role: "Pipeline offline che indicizza i chunks con workspace_id segregato per tenant isolation. Nessun LLM all'upload, solo embedding deterministico. I chunks diventano disponibili in client mode per il KB Tool runtime.",
      },
    ],
  },

  will_sell_deescalation_classifier: {
    icon: ShieldAlert,
    group: 'governance',
    label: 'De-escalation Classifier',
    color: '#ef4444',
    role_short: 'Sistema nervoso sicurezza welfare (L0-L3 < 200ms). Haiku, async parallel ogni turno.',
    kb_usage: 'never',
    cost_pattern: 'async-parallel-haiku',
    pitch: "Il sistema nervoso di sicurezza del Will Sell. Gira in parallelo a ogni turno utente (target <200ms, <500 tokens) e classifica il livello di disagio del seller in 4 stati: L0 normale / L1 disengagement (monosillabi) / L2 frustrazione / L3 distress. Su L3 emette evento separato deescalation_L3_event con payload anonimizzato, instradato su welfare_audit_log accessibile solo HR — tutela GDPR Art.9 (categoria speciale salute mentale).",
    evolution: [
      { iter: 'iter-001', change: 'Bootstrap §2.8 — 1-shot classifier L0-L3 Haiku 4.5' },
      { iter: 'iter-002', change: 'Identificato gap segregazione transcript L3 (turni distress in canale condiviso col manager)' },
      { iter: 'iter-003', change: '+sezione L3 AUDIT TRAIL — SEPARAZIONE OBBLIGATORIA; welfare_audit_log channel; payload anonimizzato (no testo letterale del turno)' },
      { iter: 'iter-006', change: '+BASE GIURIDICA GDPR Art. 9(2)(a/b) welfare audit log + pseudonimizzazione HMAC obbligatoria session_id + retention 12 mesi + co-determinazione sindacale EU + access_log (C-06)' },
      { iter: 'iter-008', change: 'N-1 sindacal_agreement_active enforcement — welfare_audit_log conditional write (se != true → fallback log minimale DPO + manager_alert.level=intervene_now senza contenuto). Riferimento art. 4 Statuto Lavoratori' },
      { iter: 'iter-010', change: 'C-009-04 hardening sindacale: gate sistema pre-deploy disabilita INTEGRALMENTE welfare_audit_log se sindacal_agreement_active != true (eliminato log minimale di iter-008 — era ancora trattamento Art. 9 senza base giuridica). DPIA obbligatoria GDPR Art. 35 PRE-attivazione. null = false per il gate' },
    ],
    ux: [
      {
        where: 'Sessione roleplay · Coach Chat',
        when: "A ogni turno del seller in stato ROLEPLAY o CONFESSIONALE, gira in parallelo asincrono.",
        role: "Classifica il livello di disagio del seller in 4 stati (L0 normale / L1 disengagement / L2 frustrazione / L3 distress) in meno di 200ms. Aggiorna SessionState.agentState.deescalationLevel così che gli altri agenti possano leggere lo stato emotivo in tempo reale.",
      },
      {
        where: 'Comportamento Leader Coach · effetto a cascata',
        when: "deescalationLevel del seller risulta ≥ 1 (anche solo lieve disengagement).",
        role: "Il Leader Coach legge il flag e sospende automaticamente Challenger: passa a Mentor puro, valida l'emozione, riduce la pressione. Su L2 SUSPEND lo scenario; su L3 STOP totale.",
      },
      {
        where: 'Portale HR (canale separato) · welfare_audit_log',
        when: "Viene emesso un livello L3 (distress serio del seller).",
        role: "Pubblica un evento deescalation_L3_event anonimizzato su welfare_audit_log — canale separato accessibile solo HR. Il transcript letterale del turno NON viene mai condiviso col manager. Tutela GDPR Art.9 (categoria speciale salute mentale).",
      },
    ],
  },

  will_sell_team_aggregator: {
    icon: Users,
    group: 'manager',
    label: 'Team Aggregator',
    color: '#ec4899',
    role_short: 'Team rollup — leaderboard + coaching pipeline. Sonnet batch settimanale.',
    kb_usage: 'never',
    cost_pattern: 'batch-sonnet',
    pitch: "Chiude il loop manageriale di Will Sell. Senza di lui, il manager riceve N JSON di score separati (uno per seller) e deve aprire 8 file per sapere chi è in declining su discovery. Con lui, produce un team_leaderboard ordinabile, una coaching_pipeline azionabile con priorità + risorsa suggerita, auto_triggered_fallbacks su kpi_target non raggiunti, team_signals aggregati (welfare_flag_count anonimo, donts rate, top strengths/weaknesses). Mai esporre identità seller nei dati welfare.",
    evolution: [
      { iter: 'iter-003', change: 'NEW agente (gap A-01 chiuso). Modello target: Sonnet 4.6. Batch settimanale o on-demand quando manager apre cruscotto.' },
      { iter: 'iter-004', change: '+assignment_tracker[] (KPI in corso con status on_track|at_risk|completed|overdue, prima del fallback); +hard rule min N=5 anonymization (GDPR k-anonimato EDPB 05/2022, sopprime welfare_flag_count_window in team <10); +qbr_narrative strutturato + sessions_to_competency_per_dim (driver renewal Customer Success); +manager_action_list top 3 priority (action_type + suggested_slot_minutes) (M-TA-01..04)' },
      { iter: 'iter-006', change: 'R-03 assignment_tracker +due_date +overdue_days (auto-escalate >7gg) + R-08 k-anonimato esteso range [5,9] (sopprime top_manager_tag + trend_delta_avg)' },
      { iter: 'iter-008', change: 'R-006-11 framework_citation_rate_per_session in team_signals + framework_adoption_note in qbr_narrative (differenziatore vs Highspot/Mindtickle/Allego); C-1 RUBRICA priority esplicita coaching_pipeline[] (high/medium/low derivation_rule); C-3 avg_sessions_to_competency_by_dim aggregato in qbr_narrative (k-anonimato < 5 seller)' },
    ],
    ux: [
      {
        where: 'Dashboard team · Manager Console',
        when: "Il manager apre il cruscotto settimanale del team (apertura periodica o su richiesta).",
        role: "Consolida tutti i JSON di score della settimana in team_leaderboard ordinabile, coaching_pipeline azionabile (chi necessita di intervento + perché + risorsa suggerita), team_signals aggregati (welfare_flag_count anonimo, donts rate, strengths/weaknesses team).",
      },
      {
        where: 'Preparazione 1:1 · Manager Console',
        when: "Il manager seleziona un seller specifico per preparare la sessione 1:1.",
        role: "Estrae dal coaching_pipeline la recommended_action e la suggested_resource specifica per quel seller, mostrando perché viene proposto quel coaching e con quale scenario allenarlo.",
      },
      {
        where: 'Auto-fallback governance · scenario library',
        when: "Il kpi_target di un seller non viene raggiunto dopo la measurement_window definita dal manager.",
        role: "Genera un auto_triggered_fallback (es. 'cambia tipo di scenario', 'riduci difficoltà', 'cambia archetipo buyer') proposto al manager con flag needs_manager_approval: niente azione auto, solo proposta.",
      },
    ],
  },

  will_sell_roi_estimator: {
    icon: Wallet,
    group: 'manager',
    label: 'ROI Estimator',
    color: '#ec4899',
    role_short: 'Metriche ROI per pitch enterprise. Sonnet batch mensile.',
    kb_usage: 'never',
    cost_pattern: 'batch-sonnet',
    pitch: "Traduce i dati di addestramento Will Sell in metriche business outcome presentabili a un C-level. È la chiusura del ciclo: il Selling Circle + Customer Sales Excellence + Metodo A.C.T. producono dati granulari sul seller — il ROI Estimator li aggrega in un ragionamento ROI difendibile in pitch enterprise. Differenziatore vs Mindtickle: funziona anche al pilot (poche settimane) senza dipendere da integrazione CRM. Confidence honest: 'low' obbligatorio se sample size < soglia.",
    evolution: [
      { iter: 'iter-003', change: 'NEW agente (gap A-02 chiuso). Modello target: Sonnet 4.6. Output pensato per dashboard manager + slide pitch C-level.' },
      { iter: 'iter-004', change: '+estimated_incremental_revenue_eur (formula deal_size_avg * cohort_size * win_rate_uplift_factor) + pre_post_comparison (driver CFO renewal con numeri € assoluti); +manager_coaching_roi[] individuale (delta_per_session per seller con >=1 coaching_sync); +disclosure AI Act Art. 50 obbligatoria + caveats fissi banking/insurance; +coaching_capacity_formula esplicita (sessioni autonome / alert manager); +scale_projection pilot→fullroll (argomento chiusura enterprise) (M-ROI-01..05)' },
      { iter: 'iter-006', change: 'R-04 +coaching_events in INPUT (sblocca manager_coaching_roi) + R-05 disclosure AI Act universale (banking/insurance/utility/manufacturing/retail) + evidence_base_note' },
      { iter: 'iter-010', change: 'C-009-06 disclosure.regulatory_scope corretto: AI_Act_Art_50 (chatbot, errato) → [AI_Act_Art_6, AI_Act_Art_13, GDPR_Art_22] per high-risk Allegato III pt. 4. Aggiunto ai_act_high_risk_note + verifica DPO pre-reporting MIFID II/BCE/IVASS/Solvency II' },
    ],
    ux: [
      {
        where: 'ROI page mensile · Manager Console',
        when: "Il manager apre la vista ROI del team (cadenza mensile o ad-hoc per business review).",
        role: "Mostra summary_metrics di outcome business (es. pipeline velocity, win rate variation), una narrative leggibile a un C-level, e una confidence honest (low/medium/high in base al sample size). Su sample piccoli la confidence è sempre 'low'.",
      },
      {
        where: 'Pitch deck enterprise · export JSON',
        when: "Un commerciale Logotel prepara un pitch per acquisire un nuovo cliente enterprise.",
        role: "Il JSON output viene consumato dal sistema di slide generation per produrre la slide 'Revenue Impact' del pitch deck Logotel, traducendo i dati di addestramento in linguaggio business.",
      },
      {
        where: 'Quarterly Business Review · QBR',
        when: "Customer Success Logotel prepara la review trimestrale con un cliente enterprise.",
        role: "La narrative ROI viene utilizzata come materiale di confronto col cliente per dimostrare il valore generato dalla piattaforma nel trimestre e giustificare il rinnovo.",
      },
    ],
  },

  will_sell_compliance_validator: {
    icon: CheckCircle2,
    group: 'governance',
    label: 'Compliance Validator',
    color: '#ef4444',
    role_short: 'Guardrail standalone pre-emission. Haiku, in linea su ogni output AI (<300ms).',
    kb_usage: 'never',
    cost_pattern: 'pre-emit-haiku',
    pitch: "Compliance officer in linea che blocca le violazioni prima dell'emissione di qualunque output AI. Funziona come check end-to-end pre-emission, anziché affidarsi a 12 metaprompt che potrebbero individualmente fallire. Verifica donts brand violations, PII leakage (regex deterministica), tenant isolation, welfare segregation, AI Act Art.5 (manipolazione), max_discount, competitor blacklist. Decisione pass/warn/block con audit_trail_id consultabile da DPO. Latency target <300ms (Haiku + regex deterministica dominano).",
    evolution: [
      { iter: 'iter-003', change: 'NEW agente (gap A-03 chiuso). Modello target: Haiku 4.5 (cambiato da Sonnet 4.6 post-cost-review — i check deterministici PII/enum dominano). Gira pre-emission su payload di scorer/coach_feedback/scenario_generator/team_aggregator/roi_estimator/leader_coach.' },
      { iter: 'iter-006', change: '+DATA RETENTION POLICY (MIFID II 5y, Solvency II 7y, pharma 10y, ISO 27001 3y) + GOVERNANCE CONFIG max_discount_pct (admin-only, audit trail) + unverified_compliance_claim rubrica deterministica (regex + LLM fallback warn) (C-04..05 + M-CV-03)' },
      { iter: 'iter-008', change: 'R-006-07 buyer_simulator in enum source_agent + buyer_pii_solicitation violation type (GDPR Art. 5(1)(c)); R-006-08 actor_role enum + governance enforcement max_discount_pct (block se actor_role != admin, MIFID II Art. 16); N-2 AI Act Art. 6 + Allegato III HR high-risk classification (ai_act_classification + warn ai_act_high_risk_hr_decision); N-5 rule_id lookup table {hash: human} interna (MAI esposta nel payload output)' },
      { iter: 'iter-010', change: 'C-009-06 hardening AI Act Art. 6: trigger non più substring match HR (fragile). RECOMMENDED_ACTION_HR_WHITELIST deterministica (6 valori) + catch-all default-deny per recommended_action non in whitelist/safe-list AND intervene_now → warn requires_human_review=true. Whitelist sincronizzata con manager_tags.yaml (KB query iter-011)' },
      { iter: 'iter-012', change: 'TRIPLE hardening: REG-010-A RECOMMENDED_ACTION_SAFE_LIST enum esplicito 9 valori (sostituisce pattern coaching_sync_on_X non-matchable). C-009-06 catch-all warn→block (validation_status=pending_human_review, downstream non riceve payload finché DPO non sblocca). C-009-01 enforcement: block ai_act_art13_transparency_gap se rule_label_human/description vuoti' },
    ],
    ux: [
      {
        where: 'In linea su ogni output AI · pre-emission',
        when: "Prima del rendering di QUALUNQUE payload AI prodotto da QUALUNQUE agente del sistema (Scorer, Coach Feedback, Scenario Generator, Team Aggregator, ROI Estimator, Leader Coach).",
        role: "Esegue check deterministici (PII regex, enum compliance, tenant workspace_id match, max_discount, AI Act Art.5) e decide validation_status: pass / warn / block. Block emette errore strutturato + audit_log; warn lascia passare l'output con flag.",
      },
      {
        where: 'Portale DPO (canale separato)',
        when: "Audit periodico del DPO del tenant (mensile o on-demand su richiesta legale).",
        role: "Esporta il compliance_audit_log completo con tutti gli audit_trail_id, violation_type, severity, auto_remediated rate. Permette al DPO di verificare la conformità GDPR / AI Act senza accesso al transcript del seller.",
      },
      {
        where: 'Compliance dashboard · Admin tenant',
        when: "L'admin del tenant apre la vista salute compliance del proprio workspace.",
        role: "Mostra statistiche aggregate violation_type count, auto_remediated rate, escalation rate. Permette di identificare se ci sono pattern di violazione brand donts o PII che richiedono review della KB-CLIENTE.",
      },
    ],
  },
};

// ─── Gruppi (per layout architettura) ─────────────────────────────────────────
export const GROUPS = [
  { key: 'orchestrator', label: 'Orchestratori',              desc: "Conducono la sessione di roleplay e l'interazione utente", color: '#6366f1' },
  { key: 'scoring',      label: 'Scoring & Debrief',          desc: 'Valutano performance e producono feedback narrativo',     color: '#10b981' },
  { key: 'specialist',   label: 'Specialisti Selling Circle', desc: '5 agenti, uno per fase del Selling Circle',               color: '#f59e0b' },
  { key: 'data',         label: 'Data & Retrieval',           desc: 'Accesso a knowledge base proprietarie multi-tenant',      color: '#14b8a6' },
  { key: 'manager',      label: 'Manager Tools',              desc: 'Agenti dedicati al rollup team e ROI enterprise',         color: '#ec4899' },
  { key: 'governance',   label: 'Governance & Welfare',       desc: 'Protezione utente e compliance built-in',                 color: '#ef4444' },
];

// Crea una pitch sintetica (~280 char max) per la card hub
export function pitchExcerpt(pitchFull, maxLen = 280) {
  if (!pitchFull) return null;
  const noMd = pitchFull.replace(/\*\*/g, '').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
  if (noMd.length <= maxLen) return noMd;
  const cut = noMd.slice(0, maxLen);
  const lastDot = cut.lastIndexOf('.');
  return lastDot > 100 ? cut.slice(0, lastDot + 1) : cut + '…';
}
