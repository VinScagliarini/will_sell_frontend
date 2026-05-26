/**
 * Mappa dei moduli UX di Will Sell.
 * Status: 'live' (prototipato e navigabile) | 'draft' (HTML legacy da portare in React) | 'todo' (da progettare).
 * `icon` è un nome semantico mappato in components/ui/Icon.jsx.
 *
 * Fonte: /user_experience/onboarding-requirements.md
 */

export const modules = {
  admin: {
    label: 'Admin Backend',
    tagline: "L'area di configurazione dell'azienda. Alimenta tutto il resto della piattaforma.",
    items: [
      { id: 'admin.onboarding', code: 'A0', title: 'Onboarding Backend', desc: 'Wizard 7 step per configurare azienda, BSIP, policy, personas, offerte, team. Punto di partenza di tutta la piattaforma.', icon: 'sliders-horizontal', status: 'live', route: 'onboarding' },
      { id: 'admin.dashboard', code: 'A·D', title: 'Dashboard Admin', desc: 'Stato di adozione del team, completamento BSIP, sfide commerciali in scadenza, segnali di drift sul brand.', icon: 'layout-dashboard', status: 'todo' },
      { id: 'admin.scenari', code: 'A·S', title: 'Gestione Scenari', desc: 'Libreria scenari generati. Editing, attivazione, retiring. Override manuale dei prompt AI.', icon: 'film', status: 'todo' },
      { id: 'admin.personas', code: 'A·P', title: 'Libreria Personas', desc: 'Gestione post-onboarding del catalogo personas. Aggiunta, clonazione, retire, sync con CRM.', icon: 'users', status: 'todo' },
      { id: 'admin.offerte', code: 'A·O', title: 'Libreria Offerte', desc: 'Catalogo offerte attive. Re-trigger della pipeline AI CVB su nuovo materiale, aggiornamento guardrail.', icon: 'package', status: 'todo' },
      { id: 'admin.sfide', code: 'A·C', title: 'Sfide Commerciali', desc: 'Pannello dedicato alle sfide attive di trimestre. Ciclo di revisione, link a fasi e offerte.', icon: 'target', status: 'todo' },
      { id: 'admin.bsip', code: 'A·B', title: 'Brand Identity (BSIP)', desc: 'Editor delle 7 dimensioni di brand fuori dal flusso onboarding. Storico revisioni e governance.', icon: 'fingerprint', status: 'todo' },
      { id: 'admin.policy', code: 'A·R', title: 'Policy & Reputation', desc: 'Editor regole reputazionali, do/don\'t critici, log delle violazioni rilevate dagli scoring.', icon: 'shield-check', status: 'todo' },
      { id: 'admin.integrations', code: 'A·I', title: 'Integrazioni & SSO', desc: 'Salesforce, HubSpot, Slack/Teams, Calendar, SCIM. Tier di integrazione (Starter/Pro/Enterprise).', icon: 'plug', status: 'todo' },
      { id: 'admin.settings', code: 'A·X', title: 'Settings & Billing', desc: 'Profilo azienda, fatturazione, ruoli amministrativi, preferenze di privacy.', icon: 'settings', status: 'todo' },
    ],
  },
  seller: {
    label: 'Seller Experience',
    tagline: "L'esperienza del venditore in allenamento. È qui che il metodo Will Sell prende vita.",
    items: [
      { id: 'seller.onboarding', code: 'B0', title: 'Onboarding Seller', desc: 'Flusso B1-B5: profilo, auto-assessment, sfide attuali, stile di vendita, primo obiettivo. 2-3 minuti.', icon: 'door-open', status: 'todo' },
      { id: 'seller.dashboard', code: 'S·D', title: 'Dashboard Seller', desc: 'Vista quotidiana: prossimo scenario raccomandato, gap in evidenza, micropodcast del giorno, streak.', icon: 'home', status: 'todo' },
      { id: 'seller.scenari', code: 'S·S', title: 'Libreria Scenari', desc: 'Browse e filtro: per fase Selling Circle, per offerta, per persona, per difficoltà.', icon: 'folder-tree', status: 'todo' },
      { id: 'seller.briefing', code: 'S·B', title: 'Briefing Scenario', desc: 'Schermata di pre-roleplay: contesto, persona card, obiettivi, fase del metodo, scoring focus.', icon: 'clipboard-list', status: 'todo' },
      { id: 'seller.chat', code: 'S·C', title: 'Roleplay Chat', desc: 'Conversazione testuale con AI buyer. Coaching annotations real-time.', icon: 'message-square', status: 'todo' },
      { id: 'seller.voice', code: 'S·V', title: 'Roleplay Voce', desc: 'Conversazione vocale con AI buyer. Trascrizione live, analisi paralinguistica, toggle coaching.', icon: 'mic', status: 'todo' },
      { id: 'seller.scorecard', code: 'S·X', title: 'Scorecard', desc: 'Risultato post-sessione: voto A-D, radar 5 fasi, BAS, ESCI, 4 metriche chiave, raccomandazioni.', icon: 'bar-chart-3', status: 'todo' },
      { id: 'seller.replay', code: 'S·R', title: 'Replay Annotato', desc: 'Riascolto della sessione con annotazioni colorate, trigger micropodcast su singoli momenti.', icon: 'rewind', status: 'todo' },
      { id: 'seller.path', code: 'S·P', title: 'Learning Path', desc: 'Grafo SVG branching adattivo. Nodi sbloccati per performance, non solo per completamento.', icon: 'git-branch', status: 'todo' },
      { id: 'seller.podcast', code: 'S·M', title: 'Micropodcast', desc: 'Episodi audio personalizzati 3-8 min, voce conversazionale, scheduling spaced repetition.', icon: 'headphones', status: 'todo' },
      { id: 'seller.knowledge', code: 'S·K', title: 'Knowledge Base', desc: 'Brand book, schede offerta, glossario metodo Will Sell, FAQ. Consultabile durante la preparazione.', icon: 'book-open', status: 'todo' },
      { id: 'seller.profilo', code: 'S·U', title: 'Profilo & Privacy', desc: 'Profilo professionale dichiarato, preferenze di coaching, storico sessioni, esportazione dati.', icon: 'user-circle', status: 'todo' },
    ],
  },
  manager: {
    label: 'Manager Experience',
    tagline: "Strumenti per chi guida il team: visione aggregata e drill-down sul singolo venditore.",
    items: [
      { id: 'manager.dashboard', code: 'M·D', title: 'Dashboard Team', desc: 'Vista aggregata: heatmap performance, fasi più deboli, sfide da rinforzare, alert su drift brand.', icon: 'trending-up', status: 'todo' },
      { id: 'manager.member', code: 'M·U', title: 'Scheda Venditore', desc: 'Drill-down sul singolo: timeline sessioni, gap dichiarati vs rilevati, micropodcast assegnati.', icon: 'search', status: 'todo' },
      { id: 'manager.assign', code: 'M·A', title: 'Assegnazioni', desc: 'Assegna scenari, sfide o percorsi a singoli o gruppi. Calendario di rotation training.', icon: 'crosshair', status: 'todo' },
      { id: 'manager.benchmark', code: 'M·B', title: 'Benchmark', desc: 'Confronto team interno vs benchmark settoriali. Trend nel tempo, correlazione con vendite reali.', icon: 'scale', status: 'todo' },
      { id: 'manager.coaching', code: 'M·C', title: '1:1 Coaching', desc: 'Slot di coaching umano con il manager, briefing automatico AI sui gap rilevati nella settimana.', icon: 'handshake', status: 'todo' },
    ],
  },
  transverse: {
    label: 'Trasversali & Infrastruttura',
    tagline: 'Pezzi comuni a tutti i ruoli — dall\'autenticazione alle notifiche.',
    items: [
      { id: 'tx.auth', code: 'T·A', title: 'Login & SSO', desc: 'Magic link, SSO/OAuth con Microsoft, Google, Okta. Onboarding device.', icon: 'lock', status: 'todo' },
      { id: 'tx.notif', code: 'T·N', title: 'Notifiche', desc: 'Push, email, in-app: assegnazioni, sfide, scadenze, micropodcast pronti.', icon: 'bell', status: 'todo' },
      { id: 'tx.help', code: 'T·H', title: 'Help & Onboarding Tooltip', desc: 'Tour guidati, tooltip contestuali, knowledge base prodotto, supporto live.', icon: 'lightbulb', status: 'todo' },
      { id: 'tx.search', code: 'T·S', title: 'Ricerca Globale', desc: 'Ricerca trasversale: scenari, personas, offerte, micropodcast, persone del team.', icon: 'search', status: 'todo' },
    ],
  },
};
