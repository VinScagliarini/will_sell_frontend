// Glossario pedagogico — vedi spec §4.5
// Ogni termine ha: label (testo visibile in tooltip header), explanation (1-2 frasi).
export const GLOSSARY = {
  'state-machine': {
    label: 'state machine (QUANDO)',
    explanation: "Codice JS deterministico. Risponde alla domanda 'quando': quando passare da BRIEF a ROLEPLAY, quando entrare in HELP_OFFER, quando chiudere a SCORE. Non decide cosa dire, gestisce solo transizioni di fase.",
  },
  'orchestrator': {
    label: 'Brief Router (COSA)',
    explanation: "Agente Sonnet. Risponde alla domanda 'cosa': cosa chiedere al prossimo Haiku, che brief preparargli (excerpt scenario, ultimi turni, focus phase, hint level). È il decisore semantico runtime, complementare alla state machine.",
  },
  'tool-calls': {
    label: 'tool-call',
    explanation: 'Quando il regista chiama uno specialista in scena: dice "tocca a te" a un agente, riceve la sua battuta, e la inserisce nello spettacolo.',
  },
  'session-state': {
    label: 'SessionState',
    explanation: 'Il taccuino condiviso: un foglio centrale in JSON dove tutti gli agenti scrivono cosa sanno e leggono cosa serve.',
  },
  'de-escalation': {
    label: 'de-escalation parallela',
    explanation: "Il vigile in ascolto: un agente leggero che ascolta in tempo reale come sta il venditore. Se vede segnali di disagio (L1/L2/L3), gli altri agenti cambiano modo.",
  },
  'tenant-isolation': {
    label: 'tenant isolation',
    explanation: "Stanze separate: ogni cliente ha la sua stanza con i suoi materiali. Le risposte vengono pescate solo dalla sua stanza, mai mischiate.",
  },
  'kb': {
    label: 'knowledge base',
    explanation: "Il manuale del sistema: una collezione di contenuti (KB-METODO Will Sell + KB-CLIENTE specifica del tenant) che gli agenti consultano on-demand. Non ad ogni turno.",
  },
  'closed-loop': {
    label: 'closed loop kb_gap_detected',
    explanation: "Quando manca una pagina del manuale: se il manuale non ha la risposta, il sistema segna 'qui manca un capitolo' e una skill separata (evoluzione-rag) lo aggiunge alla prossima versione.",
  },
  'sonnet-haiku': {
    label: 'Sonnet vs Haiku',
    explanation: "Due cervelli: Sonnet è più preciso, più costoso, più lento — per i momenti importanti. Haiku è veloce ed economico — per le risposte turno-per-turno.",
  },
  'pre-emission': {
    label: 'pre-emission check',
    explanation: "Il controllo qualità prima di parlare: come un editor che rilegge una battuta prima che vada in scena. Se trova qualcosa che non va (PII, promessa fuori budget), interviene.",
  },
  'pattern-detection': {
    label: 'pattern detection score',
    explanation: "Riconoscere le tattiche del compratore: se il buyer prova a bluffare sul prezzo o creare urgenza fittizia, il sistema misura quanto bene il venditore se ne accorge.",
  },
  'welfare-audit-log': {
    label: 'welfare audit log',
    explanation: "Il diario riservato HR: se il venditore mostra segnali di disagio serio, l'evento finisce in un canale separato che solo HR può leggere — mai nei report del manager.",
  },
  'burst-vs-always-on': {
    label: 'burst vs always-on',
    explanation: "Burst = chiamato in momenti specifici (es. Brief, Debrief). Always-on = attivo a ogni turno (es. Buyer Sim, De-escalation). Capire la differenza serve a stimare i costi.",
  },
};
