import { Network, BookUser, GraduationCap } from 'lucide-react';
import { GROUPS } from './agent-metadata.js';

// Sub-items per "Architettura sistema" — corrispondono ai 5 blocchi in ArchitecturePage
const ARCHITECTURE_CHILDREN = [
  { key: 'arch-block-1', label: 'Le due facce',  subtitle: 'orchestrator dual' },
  { key: 'arch-block-2', label: 'Evocazione',    subtitle: 'chi chiama chi' },
  { key: 'arch-block-3', label: 'State machine', subtitle: '8 fasi sessione' },
  { key: 'arch-block-4', label: 'Tre memorie',   subtitle: 'KB segregate per ruolo' },
  { key: 'arch-block-5', label: 'Welfare',       subtitle: 'L0-L3 classifier' },
];

// Sub-items per "Rubrica agenti" — gruppi + cataloghi + iterazioni
const RUBRICA_CHILDREN = [
  ...GROUPS.map(g => ({ key: `group-${g.key}`, label: g.label })),
  { key: 'section-catalogs', label: 'Cataloghi' },
  { key: 'section-iterations', label: 'Iterazioni' },
];

export const AGENTI_ITEMS = [
  { key: 'architecture', label: 'Architettura sistema', icon: Network, status: 'live',
    children: ARCHITECTURE_CHILDREN },
  { key: 'rubrica', label: 'Rubrica agenti', icon: BookUser, status: 'live',
    children: RUBRICA_CHILDREN },
  { key: 'will-sell-impara', label: 'Will Sell impara', icon: GraduationCap, status: 'partial' },
];
