import { useEffect, useState } from 'react';
import { ChatBubble } from '../../design-system/components/ChatBubble/ChatBubble.jsx';
import { HintBar } from '../../design-system/components/HintBar/HintBar.jsx';
import { ChoiceList } from '../../design-system/components/ChoiceList/ChoiceList.jsx';
import { Button } from '../../design-system/components/Button/Button.jsx';
import { FooterBrand } from '../../design-system/components/FooterBrand/FooterBrand.jsx';
import { WSHeader } from '../../design-system/components/WSHeader/WSHeader.jsx';
import { coachData } from '../../lib/coachData.js';
import shared from './CoachShared.module.css';

export default function CoachChat({ scenarioId, onComplete, onBack }) {
  const [transcript, setTranscript] = useState(null);
  const [hints, setHints] = useState(null);
  const [history, setHistory] = useState([]); // {role:'buyer'|'user', text}
  const [turnIdx, setTurnIdx] = useState(0);

  useEffect(() => {
    Promise.all([coachData.transcript(scenarioId), coachData.hints(scenarioId)])
      .then(([t, h]) => { setTranscript(t); setHints(h); setHistory([{ role: 'buyer', text: t.turns[0].buyer }]); })
      .catch((e) => console.error(e));
  }, [scenarioId]);

  if (!transcript) return <div className={shared.outer}><main className={shared.page}><p className={shared.muted}>Caricamento…</p></main><FooterBrand /></div>;

  const currentTurn = transcript.turns[turnIdx];
  const currentHint = hints?.hints?.find((h) => h.turn === currentTurn.turn);
  const isLastTurn = turnIdx >= transcript.turns.length - 1;
  const totalTurns = transcript.turns.filter((t) => t.choices && t.choices.length > 0).length + 1;

  const handleChoice = (choice) => {
    const next = transcript.turns[turnIdx + 1];
    const newHistory = [...history, { role: 'user', text: choice.text }];
    if (next) newHistory.push({ role: 'buyer', text: next.buyer });
    setHistory(newHistory);
    setTurnIdx(turnIdx + 1);
  };

  return (
    <div className={shared.outer}>
      <WSHeader />
      <main className={shared.page}>
        <div className={shared.backRow}>
          <button className={shared.backBtn} onClick={onBack} aria-label="Indietro">←</button>
          <span className={shared.muted}>Simulazione · Turno {turnIdx + 1} / {totalTurns}</span>
        </div>

        <div className={shared.transcriptScroll}>
          {history.map((m, i) => (
            <ChatBubble key={i} role={m.role === 'buyer' ? 'buyer' : 'user'} text={m.text} />
          ))}
        </div>

        {currentHint && !currentTurn.natural_close && (
          <HintBar text={currentHint.text} rule={currentHint.rule} />
        )}

        {currentTurn.choices && currentTurn.choices.length > 0 && (
          <ChoiceList choices={currentTurn.choices} onSelect={handleChoice} />
        )}

        {(isLastTurn || currentTurn.natural_close) && (
          <div className={shared.actionRow}>
            <Button variant="primary" size="lg" onClick={onComplete}>Vedi il debrief →</Button>
          </div>
        )}
      </main>
      <FooterBrand />
    </div>
  );
}
