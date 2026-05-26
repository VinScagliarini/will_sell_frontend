# Will Sell Frontend (UI Mirror)

Snapshot del frontend React di Will Sell — UI per la simulazione del Selling Circle (5 fasi: Approach, Discovery, Presentation, Objections, Closing) con sistema agentico di coaching.

## Stato del repo

**Mirror per developer review.** Non deployable autonomamente in questa forma — gli script `predev`/`prebuild` in `package.json` referenziano un generator nel monorepo principale (`../../scripts/generate-agent-registry.mjs`) e dati in `../../docs/superpowers/` + `../../user_experience/agenti/`.

Per il deploy live working ↔ Figma pixel-perfect: https://willsell-gilt.vercel.app/

## Esperienza venditore

Path applicativo `/ux/venditore` → `src/pages/ux/VenditoreUXPage.jsx`. Sidebar voci in `venditore-items.js`. Componenti shared: `PanelShell`, `PanelSidebar`, `MockupFrame`, `EmptyStatePlaceholder`, `Rationale`.

## Design System

`src/design-system/components/` (Card, Button, Tabs, FilterPills, Modal, Input, Badge). Showcase: `src/pages/DesignSystemPage.jsx`.

## Reference Figma

File `ox1n1moYUSgSbWAdwylqCN` (token + file_key in `.env.local` del monorepo principale, NON committato).
