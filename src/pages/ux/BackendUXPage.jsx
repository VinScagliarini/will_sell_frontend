import { useState, useEffect } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { PanelShell } from '../../components/PanelShell.jsx';
import { MockupFrame } from '../../components/MockupFrame.jsx';
import { Rationale } from '../../components/Rationale.jsx';
import { BACKEND_ITEMS } from './backend-items.js';
import OnboardingBackend from '../OnboardingBackend.jsx';
import FlowUxPage from '../agents/flow/FlowUxPage.jsx';

export default function BackendUXPage() {
  const [activeKey, setActiveKey] = useState('onboarding');
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/agent-registry.json').then(r => r.json()).then(setData).catch(() => {});
  }, []);

  const renderContent = () => {
    switch (activeKey) {
      case 'onboarding':
        return (
          <MockupFrame breadcrumb="Mockup · Backend › Onboarding wizard A1-A7" status="live">
            <OnboardingBackend />
          </MockupFrame>
        );
      case 'flusso-admin':
        if (!data) return <div style={{ padding: 32 }}>Caricamento…</div>;
        return <FlowUxPage data={data} filterLane="admin" />;
      case 'flusso-governance':
        if (!data) return <div style={{ padding: 32 }}>Caricamento…</div>;
        return <FlowUxPage data={data} filterLane="scenario-governance" />;
      case 'flusso-background':
        if (!data) return <div style={{ padding: 32 }}>Caricamento…</div>;
        return <FlowUxPage data={data} filterLane="background" />;
      default:
        return null;
    }
  };

  return (
    <MemoryRouter>
      <PanelShell
        macroLabel="Backend"
        items={BACKEND_ITEMS}
        activeKey={activeKey}
        onSelect={setActiveKey}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ws-space-5)' }}>
          <Rationale>
            Abbiamo separato il back-end di amministrazione dalla user-facing app perché chi
            lo usa è un ruolo diverso: l'implementatore Logotel o l'admin del cliente, non
            il venditore finale. Il wizard A1-A7 lo guida step-by-step nell'inserire identità
            del brand, offerta, profili cliente tipo, regole commerciali — input fondamentali
            per personalizzare Will Sell sul cliente. Tenere questi due mondi visivamente
            distinti evita che un venditore acceda per sbaglio a configurazioni di sistema.
          </Rationale>
          {renderContent()}
        </div>
      </PanelShell>
    </MemoryRouter>
  );
}
