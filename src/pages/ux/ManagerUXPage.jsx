import { useState, useEffect } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { PanelShell } from '../../components/PanelShell.jsx';
import { MockupFrame } from '../../components/MockupFrame.jsx';
import { Rationale } from '../../components/Rationale.jsx';
import { MANAGER_ITEMS } from './manager-items.js';
import ManagerConsolePage from '../agents/manager-console/ManagerConsolePage.jsx';
import FlowUxPage from '../agents/flow/FlowUxPage.jsx';

export default function ManagerUXPage() {
  const [activeKey, setActiveKey] = useState('console');
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/agent-registry.json').then(r => r.json()).then(setData).catch(() => {});
  }, []);

  const renderContent = () => {
    if (!data) return <div style={{ padding: 32 }}>Caricamento…</div>;
    switch (activeKey) {
      case 'console':
        return (
          <MockupFrame breadcrumb="Mockup · Manager › Console" status="live">
            <ManagerConsolePage data={data} />
          </MockupFrame>
        );
      case 'flusso-ux-agenti':
        return <FlowUxPage data={data} filterLane="manager" />;
      default:
        return null;
    }
  };

  return (
    <MemoryRouter>
      <PanelShell
        macroLabel="Manager"
        items={MANAGER_ITEMS}
        activeKey={activeKey}
        onSelect={setActiveKey}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ws-space-5)' }}>
          <Rationale>
            Abbiamo dato al manager un cruscotto che mostra il team senza esporre le trascrizioni
            dei coaching in tempo reale. Vede performance, alert, segnali di welfare aggregati,
            ma non vede chi sta sbagliando in quel preciso momento di una sessione: questo
            tutela la confidenza del coaching, evita il giudizio "a caldo" sul singolo
            venditore, e responsabilizza il manager solo sulle decisioni che gli competono
            davvero — assegnazioni, escalation, andamento aggregato del team.
          </Rationale>
          {renderContent()}
        </div>
      </PanelShell>
    </MemoryRouter>
  );
}
