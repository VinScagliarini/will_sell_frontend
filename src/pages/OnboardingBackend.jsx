import { useState } from 'react';
import Stepper from '../components/Stepper.jsx';
import Icon from '../components/ui/Icon.jsx';
import Step1Identity from './onboarding/Step1Identity.jsx';
import Step2BSIP from './onboarding/Step2BSIP.jsx';
import Step3Policy from './onboarding/Step3Policy.jsx';
import Step4Personas from './onboarding/Step4Personas.jsx';
import Step5Offers from './onboarding/Step5Offers.jsx';
import Step6Team from './onboarding/Step6Team.jsx';
import Step7Launch from './onboarding/Step7Launch.jsx';
import './onboarding/onboarding-bridge.css';

const STEPS = [
  { n: 1, label: 'Identità + Focus + Sfide', tag: 'changed', tagLabel: 'Esteso' },
  { n: 2, label: 'BSIP — Brand Identity', tag: 'changed', tagLabel: 'Anticipato' },
  { n: 3, label: 'Policy & Reputation', tag: 'new', tagLabel: 'Nuovo' },
  { n: 4, label: 'Libreria Personas', tag: 'changed', tagLabel: 'Anticipato' },
  { n: 5, label: 'Catalogo Offerte', tag: 'changed', tagLabel: 'AI-assisted' },
  { n: 6, label: 'Team + Profilo', tag: 'changed', tagLabel: 'Arricchito' },
  { n: 7, label: 'Lancio Piattaforma', tag: 'changed', tagLabel: 'Anteprima' },
];

const STEP_COMPONENTS = {
  1: Step1Identity,
  2: Step2BSIP,
  3: Step3Policy,
  4: Step4Personas,
  5: Step5Offers,
  6: Step6Team,
  7: Step7Launch,
};

export default function OnboardingBackend() {
  const [current, setCurrent] = useState(1);
  const StepComponent = STEP_COMPONENTS[current];

  const navigate = (n) => {
    setCurrent(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="ws-onboarding">
      <div className="container">
        <div className="wizard__intro">
          <h1>Onboarding Backend — Wizard 7 step</h1>
          <p className="subtitle">Riprogettazione dell'area di configurazione lato Administrator, ricalibrata sulle esigenze del venditore in allenamento. Stile Will Sell, design system AI+ Ecosystem.</p>
          <div className="wizard__legend">
            <span className="tag-pill tag-pill--kept"><span className="tag-pill__dot"></span>Confermato</span>
            <span className="tag-pill tag-pill--changed"><span className="tag-pill__dot"></span>Modificato</span>
            <span className="tag-pill tag-pill--new"><span className="tag-pill__dot"></span>Nuovo</span>
            <span className="tag-pill tag-pill--ai"><span className="tag-pill__dot"></span>AI-assisted</span>
          </div>
        </div>

        <Stepper steps={STEPS} current={current} onSelect={navigate} />

        <StepComponent />

        <div className="nav-buttons">
          <button className="btn" onClick={() => current > 1 && navigate(current - 1)}>
            <Icon name="arrow-left" size={14} strokeWidth={2} />
            Indietro
          </button>
          <button className="btn btn--primary" onClick={() => current < STEPS.length && navigate(current + 1)}>
            {current === STEPS.length ? (
              <>Attiva piattaforma <Icon name="rocket" size={15} strokeWidth={1.75} /></>
            ) : (
              <>Avanti <Icon name="arrow-right" size={14} strokeWidth={2} /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
