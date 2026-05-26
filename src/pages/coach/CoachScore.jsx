import { useEffect, useState } from 'react';
import { ScoreRadar } from '../../design-system/components/ScoreRadar/ScoreRadar.jsx';
import { ProgressBar } from '../../design-system/components/ProgressBar/ProgressBar.jsx';
import { Button } from '../../design-system/components/Button/Button.jsx';
import { PillTag } from '../../design-system/components/PillTag/PillTag.jsx';
import { FooterBrand } from '../../design-system/components/FooterBrand/FooterBrand.jsx';
import { WSHeader } from '../../design-system/components/WSHeader/WSHeader.jsx';
import { coachData } from '../../lib/coachData.js';
import shared from './CoachShared.module.css';

const BRAND_LABELS = {
  tone_match: 'Tone match',
  value_proposition: 'Value proposition',
  donts_compliance: 'Donts compliance',
  emotional: 'Emotional',
  price_positioning: 'Price positioning',
};

export default function CoachScore({ scenarioId, onBack, onHome }) {
  const [score, setScore] = useState(null);

  useEffect(() => {
    coachData.score(scenarioId).then(setScore).catch((e) => console.error(e));
  }, [scenarioId]);

  if (!score) return <div className={shared.outer}><main className={shared.page}><p className={shared.muted}>Caricamento…</p></main><FooterBrand /></div>;

  const radarScores = {
    approach: score.approach_score,
    discovery: score.discovery_score,
    presentation: score.presentation_score,
    objections: score.objections_score,
    closing: score.closing_score,
  };

  return (
    <div className={shared.outer}>
      <WSHeader />
      <main className={shared.page}>
        <div className={shared.backRow}>
          <button className={shared.backBtn} onClick={onBack} aria-label="Indietro">←</button>
          <span className={shared.muted}>Il tuo profilo</span>
        </div>

        <h1 className={shared.h2}>Il tuo profilo Selling Circle</h1>

        <ScoreRadar scores={radarScores} overall={score.overall_score} delta={score.delta_vs_previous} />

        {score.mission_completed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
            <PillTag category="missione" label="Missione superata" />
            {score.level_unlocked && <PillTag label={`Sbloccato: ${score.level_unlocked}`} />}
          </div>
        )}

        {score.coaching_tips && score.coaching_tips.length > 0 && (
          <div>
            <h2 className={shared.h2}>Cosa migliorare</h2>
            {score.coaching_tips.map((t, i) => (
              <div key={i} className={shared.tipBox}>
                <div className={shared.tipLabel}>{t.dimension}</div>
                <p className={shared.tipText}>{t.tip}</p>
                {t.principle && <div className={shared.tipPrinciple}>Principio: {t.principle}</div>}
              </div>
            ))}
          </div>
        )}

        {score.brand_alignment && (
          <div>
            <h2 className={shared.h2}>Brand alignment</h2>
            <div className={shared.brandAlignmentBox}>
              {Object.entries(score.brand_alignment).map(([k, v]) => (
                <div key={k} className={shared.brandRow}>
                  <ProgressBar value={v} label={BRAND_LABELS[k] || k} />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={shared.actionRow}>
          <Button variant="primary" size="lg" onClick={onHome}>Torna alla home →</Button>
        </div>
      </main>
      <FooterBrand />
    </div>
  );
}
