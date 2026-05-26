import { useEffect, useState } from 'react';
import { Tabs } from '../../design-system/components/Tabs/Tabs.jsx';
import { SessionStartCard } from '../../design-system/components/SessionStartCard/SessionStartCard.jsx';
import { GradientBlobCard } from '../../design-system/components/GradientBlobCard/GradientBlobCard.jsx';
import { CoachConfrontCard } from '../../design-system/components/CoachConfrontCard/CoachConfrontCard.jsx';
import { ResumeCarousel } from '../../design-system/components/ResumeCarousel/ResumeCarousel.jsx';
import { FooterBrand } from '../../design-system/components/FooterBrand/FooterBrand.jsx';
import { WSHeader } from '../../design-system/components/WSHeader/WSHeader.jsx';
import { coachData } from '../../lib/coachData.js';
import shared from './CoachShared.module.css';
import CoachLibrary from './CoachLibrary.jsx';
import CoachFreeChat from './CoachFreeChat.jsx';

const TAB_ITEMS = [
  { value: 'sessione', label: 'La tua sessione' },
  { value: 'coach', label: 'Il tuo Coach' },
  { value: 'allenamenti', label: 'I tuoi allenamenti' },
];

export default function CoachHome({ onSelectScenario }) {
  const [data, setData] = useState({ scenarios: [], memory: null });
  const [activeTab, setActiveTab] = useState('sessione');

  useEffect(() => {
    Promise.all([coachData.scenarios(), coachData.userMemory()])
      .then(([s, m]) => setData({ scenarios: s.scenarios, memory: m }))
      .catch((e) => console.error('[coach] load failed:', e));
  }, []);

  const { scenarios, memory } = data;
  const offerta = scenarios.find((s) => s.type === 'offerta');
  const cliente = scenarios.find((s) => s.type === 'cliente');
  const missione = scenarios.find((s) => s.type === 'missione');

  return (
    <div className={shared.outer}>
      <WSHeader userName={memory?.user?.name || 'Maria'} />
      <main className={shared.page}>
        <header className={shared.intro}>
          <h1 className={shared.greetingBrand}>Ciao {memory?.user?.name || 'Maria'},</h1>
          <p className={shared.greetingTagline}>non perdiamo il ritmo!</p>
        </header>

        <Tabs
          variant="segmented"
          items={TAB_ITEMS}
          active={activeTab}
          onSelect={setActiveTab}
        />

        {activeTab === 'sessione' && (
          <>
            <SessionStartCard
              title="Parti con la tua sessione quotidiana"
              progressLabel="Punteggio generale:"
              progressValue={memory?.overall_score ?? 78}
            />

            <div className={shared.simGrid}>
              {cliente && (
                <GradientBlobCard
                  category="cliente"
                  title={cliente.title.toUpperCase()}
                  description={cliente.subtitle}
                  onClick={() => onSelectScenario(cliente.id)}
                />
              )}
              {offerta && (
                <GradientBlobCard
                  category="offerta"
                  title={offerta.title.toUpperCase()}
                  description={offerta.subtitle}
                  onClick={() => onSelectScenario(offerta.id)}
                />
              )}
            </div>

            {missione && (
              <GradientBlobCard
                category="missione"
                title={missione.title.toUpperCase()}
                description={missione.subtitle}
                chips={missione.mission_chips}
                onClick={() => onSelectScenario(missione.id)}
              />
            )}

            <CoachConfrontCard placeholder="Lorem ipsum" />

            {memory?.last_sessions?.length > 0 && (
              <ResumeCarousel
                sessions={memory.last_sessions}
                onSelect={(id) => onSelectScenario(id)}
              />
            )}
          </>
        )}

        {activeTab === 'coach' && <CoachFreeChat />}

        {activeTab === 'allenamenti' && (
          <CoachLibrary onSelectScenario={onSelectScenario} />
        )}
      </main>
      <FooterBrand />
    </div>
  );
}
