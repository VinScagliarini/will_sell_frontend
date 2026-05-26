import { Package, Users, Tag } from 'lucide-react';

export const CATALOG_META = {
  micro_behaviors: {
    icon: Package,
    color: '#f59e0b',
    label: 'Micro behaviors',
    description_short: 'Pattern comportamentali del buyer simulato (15 entries, 5 avversariali)',
    pitch: "Catalogo dei pattern comportamentali tipici del buyer simulato. Ogni entry descrive un comportamento concreto (es. silent_treatment, false_urgency, ghost_and_reappear) con le regole di emissione, l'impatto sulle scoring dimensions e — per i 5 pattern avversariali — il vincolo etico AI Act Art.5 (training al riconoscimento difensivo, non emulazione). È la fonte unica di verità per gli agenti che simulano o classificano comportamenti buyer.",
    consumers: ['will_sell_buyer_simulator', 'will_sell_scenario_generator', 'will_sell_scorer'],
    consumer_notes: {
      will_sell_buyer_simulator: 'Carica i micro_behaviors attivi nella sessione corrente per produrre risposte buyer coerenti (es. obiezioni avversariali bluff_competitor_offer / silent_treatment).',
      will_sell_scenario_generator: 'Compone manager_target_micro_behaviors selezionando entries del catalogo, applicando validation rules combo archetype × behavior.',
      will_sell_scorer: 'Usa il campo scoring_impact dei micro_behaviors per calcolare pattern_detection_score (6a dimensione iter-003).',
    },
  },

  persona_archetypes: {
    icon: Users,
    color: '#ec4899',
    label: 'Persona archetypes',
    description_short: 'Archetipi buyer cross-settore (12 archetipi, 6 base + 4 enterprise + 2 vertical)',
    pitch: "Catalogo degli archetipi buyer che il sistema può simulare. Ogni archetipo include motivazioni, comunicazione tipo, decision pattern, organizational_friction (vincoli organizzativi reali come capex_freeze_quarterly, dpia_required), DMU map (chi decide cosa nel buying committee) e micro_behaviors associati. Sostituto del 'persona generico' — qui ogni archetipo è semanticamente carico per generare scenari credibili.",
    consumers: ['will_sell_buyer_simulator', 'will_sell_scenario_generator'],
    consumer_notes: {
      will_sell_buyer_simulator: "Adotta l'archetipo specificato dallo scenario per la sessione, modulando comunicazione/obiezioni/friction in base ai campi dell'archetipo.",
      will_sell_scenario_generator: 'Sceglie un archetype dal catalogo in fase di generazione scenario, applicando la difficulty×experience matrix (es. base vieta archetipi enterprise per junior).',
    },
  },

  manager_tags: {
    icon: Tag,
    color: '#14b8a6',
    label: 'Manager tags',
    description_short: 'Vocabolario chiuso per aggregazione team-level (gap iter-003 C-10)',
    pitch: "Catalogo del vocabolario chiuso di tag che lo scorer assegna a fine sessione per consentire l'aggregazione team-level. Senza questo catalogo, ogni scorer emetterebbe stringhe libere e il Team Aggregator non potrebbe consolidare il rollup. Include la derivazione esplicita tag↔micro_behaviors+score thresholds (es. price_capitulation se discount_offered_pct > max_discount_kb_client).",
    consumers: ['will_sell_scorer', 'will_sell_team_aggregator'],
    consumer_notes: {
      will_sell_scorer: 'Sceglie 1-3 tag dal catalogo per ogni sessione, basandosi su threshold automatici (no scelta libera).',
      will_sell_team_aggregator: 'Conta occorrenze dei tag nel team per produrre coaching_pipeline + team_signals (es. "3 seller su 8 hanno price_capitulation su scenari finance").',
    },
  },
};

export function getCatalogPitch(name) {
  return CATALOG_META[name];
}

// Reverse lookup: dati un nome agente, restituisce i cataloghi che lo consumano.
export function getCatalogsConsumingAgent(agentKey) {
  return Object.entries(CATALOG_META)
    .filter(([, meta]) => meta.consumers.includes(agentKey))
    .map(([name, meta]) => ({ name, label: meta.label, icon: meta.icon, color: meta.color }));
}
