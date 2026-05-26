import { useEffect, useState } from 'react';
import { CoachAvatar } from '../../design-system/components/CoachAvatar/CoachAvatar.jsx';
import { Button } from '../../design-system/components/Button/Button.jsx';
import { FooterBrand } from '../../design-system/components/FooterBrand/FooterBrand.jsx';
import { WSHeader } from '../../design-system/components/WSHeader/WSHeader.jsx';
import { coachData } from '../../lib/coachData.js';
import shared from './CoachShared.module.css';

export default function CoachDebrief({ scenarioId, onContinue, onBack }) {
  const [debrief, setDebrief] = useState(null);

  useEffect(() => {
    coachData.debrief(scenarioId).then(setDebrief).catch((e) => console.error(e));
  }, [scenarioId]);

  if (!debrief) return <div className={shared.outer}><main className={shared.page}><p className={shared.muted}>Caricamento…</p></main><FooterBrand /></div>;

  return (
    <div className={shared.outer}>
      <WSHeader />
      <main className={shared.page}>
        <div className={shared.backRow}>
          <button className={shared.backBtn} onClick={onBack} aria-label="Indietro">←</button>
          <span className={shared.muted}>Debrief</span>
        </div>

        <CoachAvatar />

        <div className={shared.debriefBox}>{debrief.coach_feedback_narrative}</div>

        {debrief.highlight_moments && debrief.highlight_moments.length > 0 && (
          <div>
            <h2 className={shared.h2}>Momenti chiave</h2>
            <div className={shared.highlightsList}>
              {debrief.highlight_moments.map((h, i) => (
                <div key={i} className={[shared.highlight, shared[h.type]].join(' ')}>
                  <span className={shared.turn}>T{h.turn_number || h.turn}</span>
                  <span className={shared.reason}>{h.reason}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={shared.actionRow}>
          <Button variant="primary" size="lg" onClick={onContinue}>Vedi lo score →</Button>
        </div>
      </main>
      <FooterBrand />
    </div>
  );
}
