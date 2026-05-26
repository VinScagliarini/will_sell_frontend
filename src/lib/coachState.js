export const COACH_ROUTES = {
  HOME: 'coach-home',
  BRIEF: 'coach-brief',
  CHAT: 'coach-chat',
  DEBRIEF: 'coach-debrief',
  SCORE: 'coach-score',
};

export function initialCoachState() {
  return {
    route: COACH_ROUTES.HOME,
    scenarioId: null,
    turnIndex: 0,
    choices: [],
  };
}

export function gotoBrief(state, scenarioId) {
  return { ...state, route: COACH_ROUTES.BRIEF, scenarioId, turnIndex: 0, choices: [] };
}

export function gotoChat(state) {
  return { ...state, route: COACH_ROUTES.CHAT };
}

export function gotoDebrief(state) {
  return { ...state, route: COACH_ROUTES.DEBRIEF };
}

export function gotoScore(state) {
  return { ...state, route: COACH_ROUTES.SCORE };
}

export function gotoHome(state) {
  return { ...state, route: COACH_ROUTES.HOME };
}

export function recordChoice(state, choice) {
  return {
    ...state,
    choices: [...state.choices, { turn: state.turnIndex + 1, choice }],
    turnIndex: state.turnIndex + 1,
  };
}
