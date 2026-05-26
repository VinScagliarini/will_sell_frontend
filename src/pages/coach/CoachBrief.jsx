import { useEffect, useState } from 'react';
import { BriefCard } from '../../design-system/components/BriefCard/BriefCard.jsx';
import { Button } from '../../design-system/components/Button/Button.jsx';
import { PillTag } from '../../design-system/components/PillTag/PillTag.jsx';
import { FooterBrand } from '../../design-system/components/FooterBrand/FooterBrand.jsx';
import { WSHeader } from '../../design-system/components/WSHeader/WSHeader.jsx';
import { coachData } from '../../lib/coachData.js';
import shared from './CoachShared.module.css';

export default function CoachBrief({ scenarioId, onStart, onBack }) {
  const [scenario, setScenario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    coachData.scenarios()
      .then((s) => setScenario(s.scenarios.find((x) => x.id === scenarioId) || null))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [scenarioId]);

  if (loading) return <div className={shared.outer}><main className={shared.page}><p className={shared.muted}>Caricamento…</p></main><FooterBrand /></div>;

  if (!scenario) return (
    <div className={shared.outer}>
      <main className={shared.page}>
        <div className={shared.backRow}>
          <button className={shared.backBtn} onClick={onBack} aria-label="Indietro">←</button>
          <span className={shared.muted}>Briefing</span>
        </div>
        <h2 className={shared.h2}>Scenario da definire</h2>
        <p className={shared.muted}>Questo allenamento è in fase di definizione dei dati.</p>
      </main>
      <FooterBrand />
    </div>
  );

  return (
    <div className={shared.outer}>
      <WSHeader />
      <main className={shared.page}>
        <div className={shared.backRow}>
          <button className={shared.backBtn} onClick={onBack} aria-label="Indietro">←</button>
          <span className={shared.muted}>Briefing</span>
        </div>

        <div className={shared.scenarioMeta}>
          <PillTag category={scenario.type} />
          <span className={shared.muted}>{scenario.estimated_duration_min} min · {scenario.selling_circle_focus.join(' + ')}</span>
        </div>
        <h1 className={shared.scenarioTitle}>{scenario.title}</h1>

        <BriefCard
          buyerName={scenario.buyer.name}
          buyerRole={scenario.buyer.role}
          context={scenario.buyer.context}
          objective={scenario.objective}
          rules={scenario.rules_of_the_game}
        />

        <div className={shared.actionRow}>
          <Button variant="primary" size="lg" onClick={onStart}>Inizia simulazione →</Button>
        </div>
      </main>
      <FooterBrand />
    </div>
  );
}
