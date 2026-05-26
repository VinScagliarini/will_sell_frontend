# Will Sell — Design System

Foundation del DS Will Sell. Tokens + componenti riutilizzabili per la Sales Coaching App e il Control Panel.

## Riferimento spec

`docs/superpowers/specs/2026-05-20-design-system-deliverable.md`

## Stato

- ✅ Token foundation (color, type, spacing, radius, shadow, motion) allineati a Figma
- ✅ Button, Card, ChatBubble, Tabs
- ⏳ HintPanel, ChoiceList, BriefCard, LevelBadge, Banner, ProgressIndicator, ScoreRadar, CoachAvatar — Plan 2
- ⏳ Sidebar/TopNav globali, DataTable, KPIWidget, Stepper, Modal — Plan separato

## Font confermati da Figma

- **Roboto** (body): font dominante (558 occorrenze nel file)
- **MuseoModerno** (display): heading + branding (6 occorrenze, weight 400)
- Inter: secondario (10 occ — A/B test in valutazione)
- Road Rage: decorativo (2 occ — uso minimale)

## Come usare i tokens

I tokens vivono come CSS custom properties globali in `tokens.css` (caricato in `main.jsx` prima dei legacy `styles/*.css` per priorità sui nuovi componenti).

Nei tuoi CSS modules:

```css
.myComponent {
  color: var(--ws-color-text);
  padding: var(--ws-space-4);
  border-radius: var(--ws-radius-md);
  font-family: var(--ws-font-body);
}
```

Per logica JS condizionale, importa da `tokens.js`:

```javascript
import { wsColor, wsBreakpoint } from '../design-system/tokens.js';
```

## Come aggiungere un componente

1. Crea `components/MyComponent/MyComponent.jsx` + `MyComponent.module.css`
2. Usa solo CSS custom properties dei tokens — niente colori/spaziature hardcoded
3. Aggiungi una sezione demo in `src/pages/DesignSystemPage.jsx`
4. Aggiorna questo README

## Naming

Prefisso `ws-` per tutte le custom properties CSS. Componenti React in PascalCase, classi CSS in camelCase (CSS Modules locale).

## Coesistenza con DS-AIplus legacy

I file in `src/styles/*.css` (tokens `--ds-*`, brand `--brand-*`, `--app-*`) restano come **fallback** per le pagine pre-esistenti (HomePage, Knowledge Explorer, Onboarding) finché non vengono restilizzate.

I nuovi componenti devono usare ESCLUSIVAMENTE i token `--ws-*` di questa cartella.

## Workflow UX ↔ noi

UX produce in Figma → noi importiamo. Per ciò che manca: proponiamo nel visual companion → UX recepisce in Figma → convergiamo.

Vedi `docs/superpowers/specs/2026-05-20-design-system-deliverable.md` §3 per dettagli.
