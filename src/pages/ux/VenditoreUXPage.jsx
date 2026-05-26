import { useState, useEffect } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { PanelShell } from '../../components/PanelShell.jsx';
import { MockupFrame } from '../../components/MockupFrame.jsx';
import { EmptyStatePlaceholder } from '../../components/EmptyStatePlaceholder.jsx';
import { Rationale } from '../../components/Rationale.jsx';
import { VENDITORE_ITEMS } from './venditore-items.js';

import CoachHome from '../coach/CoachHome.jsx';
import CoachBrief from '../coach/CoachBrief.jsx';
import CoachFreeChat from '../coach/CoachFreeChat.jsx';
import CoachLibrary from '../coach/CoachLibrary.jsx';
import FlowUxPage from '../agents/flow/FlowUxPage.jsx';

const STATUS_BY_KEY = Object.fromEntries(
  VENDITORE_ITEMS.filter(i => i.key && i.status).map(i => [i.key, i.status])
);

const LABEL_BY_KEY = Object.fromEntries(
  VENDITORE_ITEMS.filter(i => i.key && i.label).map(i => [i.key, i.label])
);

export default function VenditoreUXPage() {
  const [activeKey, setActiveKey] = useState('home');
  const [agentData, setAgentData] = useState(null);

  useEffect(() => {
    fetch('/agent-registry.json').then(r => r.json()).then(setAgentData).catch(() => {});
  }, []);

  const breadcrumb = `Mockup · Venditore › ${LABEL_BY_KEY[activeKey] || ''}`;
  const status = STATUS_BY_KEY[activeKey] || 'live';

  const renderContent = () => {
    switch (activeKey) {
      case 'home':
        return (
          <MockupFrame breadcrumb={breadcrumb} status={status}>
            <CoachHome onSelectScenario={() => setActiveKey('allenamento-offerta')} />
          </MockupFrame>
        );
      case 'allenamento-offerta':
        return (
          <MockupFrame breadcrumb={breadcrumb} status={status}>
            <CoachBrief
              scenarioId="daily-offerta"
              onStart={() => setActiveKey('chat-coach')}
              onBack={() => setActiveKey('home')}
            />
          </MockupFrame>
        );
      case 'allenamento-cliente':
        return (
          <MockupFrame breadcrumb={breadcrumb} status={status}>
            <CoachBrief
              scenarioId="daily-cliente"
              onStart={() => setActiveKey('chat-coach')}
              onBack={() => setActiveKey('home')}
            />
          </MockupFrame>
        );
      case 'allenamento-missioni':
        return (
          <MockupFrame breadcrumb={breadcrumb} status={status}>
            <CoachBrief
              scenarioId="daily-missione"
              onStart={() => setActiveKey('chat-coach')}
              onBack={() => setActiveKey('home')}
            />
          </MockupFrame>
        );
      case 'chat-coach':
        return (
          <MockupFrame breadcrumb={breadcrumb} status={status}>
            <CoachFreeChat />
          </MockupFrame>
        );
      case 'flusso-ux-agenti':
        // Pagina del pannello (didattica), NON mockup app → niente MockupFrame
        if (!agentData) return <div>Caricamento…</div>;
        return <FlowUxPage data={agentData} filterLane="coach" />;
      case 'libreria':
        return (
          <MockupFrame breadcrumb={breadcrumb} status={status}>
            <CoachLibrary onSelectScenario={() => setActiveKey('home')} />
          </MockupFrame>
        );
      case 'dashboard':
        return (
          <EmptyStatePlaceholder
            title="Dashboard venditore"
            description="Vista personale del venditore con metriche di progresso: punteggi Selling Circle delle ultime sessioni, velocità di apprendimento, prossimi allenamenti consigliati dal coach, obiettivi raggiunti."
          />
        );
      case 'profilo':
        return (
          <EmptyStatePlaceholder
            title="Profilo venditore"
            description="Identità, ruolo, esperienza, area geografica, preferenze di apprendimento. Modifica delle informazioni personali e visualizzazione del proprio livello rispetto al team."
          />
        );
      case 'onboarding':
        return (
          <EmptyStatePlaceholder
            title="Onboarding venditore"
            description="Wizard di primo accesso: inserimento profilo, valutazione iniziale dello stile di vendita e dell'anzianità, calibrazione del coach sulla persona, primo allenamento guidato."
          />
        );
      default:
        return null;
    }
  };

  return (
    <MemoryRouter>
      <PanelShell
        macroLabel="Venditore"
        items={VENDITORE_ITEMS}
        activeKey={activeKey}
        onSelect={setActiveKey}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ws-space-5)' }}>
          <Rationale>
            Abbiamo progettato l'esperienza del venditore intorno a un'idea: la quotidianità
            di chi vende è scandita da tre allenamenti distinti (capire l'offerta, capire il
            cliente, sbloccare una missione) e da un coach sempre disponibile che lo accompagna.
            Il resto — dashboard, profilo, onboarding — supporta questo flusso ma non lo
            sostituisce. La sidebar a sinistra non è la sidebar dell'app del venditore: è la
            mappa di chi vuole esplorare e capire l'esperienza che il venditore vive ogni
            giorno.
          </Rationale>
          {renderContent()}
        </div>
      </PanelShell>
    </MemoryRouter>
  );
}
