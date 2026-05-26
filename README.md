# Will Sell — Pannello di controllo

SPA React che funge da pannello di controllo + showcase dell'esperienza Will Sell: documenta il sistema agentico, mostra mockup delle UX per Venditore/Manager/Backend, ed esplora il Design System.

**Live:** https://willsell-gilt.vercel.app/ (auto-deploy Vercel)

## Avvio rapido

```bash
cd user_experience/prototype-react
npm install
npm run dev
```

Apre su `http://localhost:5173`. Lo script `predev` rigenera automaticamente `public/agent-registry.json` dai sorgenti in `agents/`.

```bash
npm run build      # build produzione → dist/
npm run preview    # serve dist/ in locale
```

## Struttura — IA del pannello

Top-menu: **Home · Knowledge · Agenti · UX**

| Path | Componente | Contenuto |
|---|---|---|
| `/` | `ControlPanelHome` | hub iniziale |
| `/knowledge` | `KnowledgeExplorer` | feature, fonti, gap, iter logs |
| `/agenti#/architecture` | `ArchitecturePage` | 5 diagrammi sistema agentico |
| `/agenti#/rubrica` | `RubricaPage` | 15 metaprompts + 7 cataloghi + iterazioni |
| `/agenti#/rubrica/agents/:name` | `MetapromptDetail` | dettaglio agente |
| `/agenti#/rubrica/catalogs/:name` | `CatalogDetail` | dettaglio catalogo |
| `/agenti#/skills` | `SkillsList` | skill repository |
| `/agenti#/will-sell-impara` | `WillSellImparaPage` | ciclo closed-loop knowledge |
| `/ux` | `UXHub` | 4 macro: Venditore/Manager/Backend/Design System |
| `/ux/venditore` | `VenditoreUXPage` | PanelShell 10 voci (Home, 3 allenamenti, Chat, Flusso, Libreria + 3 soon) |
| `/ux/manager` | `ManagerUXPage` | Console manager + Flusso lane manager |
| `/ux/backend` | `BackendUXPage` | Onboarding wizard A1-A7 + 3 lane (Admin, Approvazione scenari, Background) |
| `/ux/design-system` | `DesignSystemPage` | showcase componenti DS |

## Sorgenti chiave

**Componenti pannello (`src/components/`):**
- `PanelShell.jsx` — layout 2-col sidebar + content per le pagine di pannello
- `PanelSidebar.jsx` — sidebar con sub-items espandibili + scroll-spy
- `MockupFrame.jsx` — finestra per mockup app embedded
- `EmptyStatePlaceholder.jsx` — pattern unificato per pagine soon
- `Rationale.jsx` — callout "Perché questa scelta" obbligatorio sotto ogni heading di modulo
- `TopNav.jsx`, `TopBar.jsx` — navigation principale

**Design system (`src/design-system/`):**
- `tokens.css` — token `--ws-*` (colors, spacing, typography, radii, shadows, fonts)
- `components/` — Card, Button, Tabs, FilterPills, Modal, Input, Badge, ResumeCard, GradientBlobCard
- Showcase: `src/pages/DesignSystemPage.jsx` → `/ux/design-system`

**Agenti (`src/pages/agents/`):**
- `agent-metadata.js` — registry locale di metadata UI degli agenti (label, color, icon, pitch, role_short, group)
- `agent-locations.js` — mapping lane → vista UX
- `agenti-items.js` — registry sidebar per pannello Agenti
- `architecture/` — 6 diagrammi: OrchestratorPattern, StateMachineDiagram, EvocationDiagram, ThreeMemoriesDiagram, DeescalationDiagram, SequenceDiagram, ClosedLoopDiagram, KBEvocationCallout
- `shared/AgentChip.jsx`, `AgentTypologyBadge.jsx`, `CatalogChip.jsx`, `Glossary.jsx`

## Build pipeline

Lo script `scripts/generate-agent-registry.mjs` (root repo) legge i sorgenti markdown degli agenti in `agents/` e produce `public/agent-registry.json` consumato dall'SPA. Eseguito automaticamente da `predev` e `prebuild`.

## Convenzioni

- **CSS:** preferire token `--ws-*`. No gradient hardcoded (documentare con `/* WHY */` se necessari).
- **Icone:** `lucide-react`. No emoji.
- **Rationale per modulo:** ogni sezione del pannello vuole un callout `<Rationale>` "Perché questa scelta" sotto l'heading.
- **Pattern legacy `.ke-*`:** confinati al Knowledge Explorer (ws-bridge.css). Non riutilizzare in nuove pagine.

## Carryover noti

- Knowledge Explorer + OnboardingBackend usano CSS legacy via bridge file (`ws-bridge.css`, `onboarding-bridge.css`) — refactor pianificato come phase dedicata
- Dipendenze: bump major disponibili (React 19, Vite 8, Router 7) — deferred
- Manager UX ha solo 2 voci, contenuto da espandere

Vedi `docs/superpowers/HANDOFF-*.md` per dettagli sessione per sessione.
