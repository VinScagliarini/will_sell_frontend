import { Sliders, GitBranch, Workflow, Settings2 } from 'lucide-react';

export const BACKEND_ITEMS = [
  { key: 'onboarding', label: 'Onboarding wizard A1-A7', icon: Sliders, status: 'live' },
  { key: 'flusso-admin', label: 'Flusso · Admin', icon: GitBranch, status: 'live' },
  { key: 'flusso-governance', label: 'Flusso · Scenario governance', icon: Settings2, status: 'live' },
  { key: 'flusso-background', label: 'Flusso · Background', icon: Workflow, status: 'live' },
];
