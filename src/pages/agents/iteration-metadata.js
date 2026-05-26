export const ITERATION_META = {
  'iter-001': {
    label: 'iter-001',
    date: '2026-05-20',
    personas_count: 6,
    issues: { high: 6, medium: 32, low: 11 },
    runtime_minutes: 18,
    scope: "Bootstrap design-foundry. Primo audit del sistema agentico Will Sell dopo Plan 1 (foundation) e Plan 3 (Selling Circle specialists + KB tool + de-escalation classifier). Le 6 personas critic (sales_rep_veterano, sales_rep_junior, sales_manager, buyer_realistic, compliance_officer, logotel_business_owner) hanno verificato 12 metaprompt e identificato i primi gap su brand reference, tenant isolation, Challenger-on-junior, dimensione di scoring orfana.",
    prev: null,
    next: 'iter-002',
  },
  'iter-002': {
    label: 'iter-002',
    date: '2026-05-21',
    personas_count: 6,
    issues: { high: 38, medium: 15, low: 4 },
    runtime_minutes: 21,
    scope: "Re-audit post Milestone B (5 metaprompt evoluti, 2 cataloghi v2 seed). Le 6 personas hanno verificato l'evoluzione iter-001 e identificato nuovi gap: business_signals.deal_readiness ambiguo (simulation vs CRM), manager_alert assente, learning_velocity senza loop coach_feedback, 4 archetipi enterprise mancanti (poi aggiunti in iter-003), 5 micro_behaviors avversariali da introdurre.",
    prev: 'iter-001',
    next: 'iter-003',
  },
  'iter-003': {
    label: 'iter-003',
    date: '2026-05-21',
    personas_count: 6,
    issues: { high: 24, medium: 30, low: 13 },
    runtime_minutes: 25,
    scope: "B-evolution check (post catalog v2 + scorer/scenario/feedback iter-002 follow-up). Le 6 personas hanno verificato lo stato dopo l'evoluzione iter-002 e generato 67 issues totali, con 24 HIGH chiusi al 100% nel follow-up 2026-05-21 (M-09 compact_veteran split + C-03 OpEx friction + C-04 AI Act friction + C-05 vertical pharma/retail). Restano 30 MEDIUM + 13 LOW per iter-004.",
    closeout_included: true,
    prev: 'iter-002',
    next: null,
  },
};

export function getIterationMeta(id) {
  return ITERATION_META[id];
}
