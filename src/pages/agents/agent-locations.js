import { UX_LANES } from './flow/flow-data.js';

// Mappa: quale lane appartiene a quale "vista" del Flusso UX.
// La lane 'manager' NON appartiene al FlowUxPage (vive nel Manager Console
// dedicato), quindi viene omessa.
const LANE_TO_VIEW = {
  coach: { view: 'venditore', label: 'Venditore' },
  admin: { view: 'admin', label: 'Admin tenant' },
  'scenario-governance': { view: 'admin', label: 'Admin tenant' },
  background: { view: 'governance', label: 'Controllo' },
};

export function getAgentFlowAppearances(agentKey) {
  const appearances = [];
  UX_LANES.forEach((lane) => {
    const laneMap = LANE_TO_VIEW[lane.key];
    if (!laneMap) return;
    lane.steps.forEach((step, idx) => {
      const inAgents = step.agents?.includes(agentKey);
      const inSequence = step.sequence?.some((s) => s.agent === agentKey);
      if (inAgents || inSequence) {
        appearances.push({
          viewKey: laneMap.view,
          viewLabel: laneMap.label,
          laneKey: lane.key,
          laneLabel: lane.label,
          laneColor: lane.color,
          stepIdx: idx,
          stepTitle: step.title,
          stepScreen: step.screen,
        });
      }
    });
  });
  return appearances;
}

const ARCH_BLOCKS = {
  1: { label: 'Le due facce', subtitle: 'orchestrator dual + buyer persona' },
  2: { label: 'Evocazione', subtitle: 'chi chiama chi (hub Leader Coach)' },
  3: { label: 'State machine', subtitle: '8 fasi della sessione' },
  4: { label: 'Tre memorie', subtitle: 'KB-METODO + KB-CLIENTE + closed loop' },
  5: { label: 'Welfare', subtitle: 'De-escalation L0-L3' },
};

const AGENT_ARCH_MAP = {
  will_sell_leader_coach: [1, 2, 3, 5],
  will_sell_buyer_simulator: [1, 2, 3],
  will_sell_scenario_generator: [1, 2, 3, 4],
  will_sell_scorer: [1, 2, 3, 4],
  will_sell_coach_feedback: [1, 2, 3, 4],
  will_sell_circle_APPROACH: [2, 3],
  will_sell_circle_DISCOVERY: [2, 3],
  will_sell_circle_PRESENTATION: [2, 3],
  will_sell_circle_OBJECTIONS: [2, 3],
  will_sell_circle_CLOSING: [2, 3],
  will_sell_kb_tool: [1, 2, 4],
  will_sell_deescalation_classifier: [2, 3, 5],
  will_sell_compliance_validator: [2, 3, 5],
  will_sell_team_aggregator: [2],
  will_sell_roi_estimator: [2],
};

export function getAgentArchAppearances(agentKey) {
  const blocks = AGENT_ARCH_MAP[agentKey] || [];
  return blocks.map((n) => ({ block: n, ...ARCH_BLOCKS[n] }));
}

// Mappa: in quali zone della Manager Console compare l'agente.
const MGR_ZONES = {
  leaderboard: 'Leaderboard team',
  coaching: 'Coaching pipeline',
  one_on_one: '1:1 prep',
  roi: 'ROI summary',
};

const AGENT_MGR_MAP = {
  will_sell_scorer: ['leaderboard', 'coaching', 'one_on_one'],
  will_sell_team_aggregator: ['leaderboard', 'coaching', 'one_on_one', 'roi'],
  will_sell_coach_feedback: ['one_on_one'],
  will_sell_roi_estimator: ['roi'],
};

export function getAgentManagerAppearances(agentKey) {
  const zones = AGENT_MGR_MAP[agentKey] || [];
  return zones.map((z) => ({ zone: z, label: MGR_ZONES[z] }));
}

import { getCatalogsConsumingAgent } from './catalog-metadata.js';

// Wrapper che riusa CATALOG_META → restituisce array di cataloghi consumati da agentKey.
export function getAgentCatalogConsumed(agentKey) {
  return getCatalogsConsumingAgent(agentKey);
}
