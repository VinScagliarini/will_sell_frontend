const BASE = '/coach';

async function fetchJson(path) {
  const res = await fetch(`${BASE}/${path}`);
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json();
}

export const coachData = {
  scenarios: () => fetchJson('scenarios.json'),
  userMemory: () => fetchJson('user-memory.json'),
  transcript: (scenarioId) => fetchJson(`transcripts/${scenarioId}.json`),
  hints: (scenarioId) => fetchJson(`hints/${scenarioId}.json`),
  debrief: (scenarioId) => fetchJson(`debriefs/${scenarioId}.json`),
  score: (scenarioId) => fetchJson(`scores/${scenarioId}.json`),
};
