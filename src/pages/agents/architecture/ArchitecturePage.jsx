import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Brain } from 'lucide-react';
import { Rationale } from '../../../components/Rationale.jsx';
import { OrchestratorPattern } from './OrchestratorPattern.jsx';
import { SequenceDiagram } from './SequenceDiagram.jsx';
import { EvocationDiagram } from './EvocationDiagram.jsx';
import { StateMachineDiagram } from './StateMachineDiagram.jsx';
import { ThreeMemoriesDiagram } from './ThreeMemoriesDiagram.jsx';
import { KBEvocationCallout } from './KBEvocationCallout.jsx';
import { DeescalationDiagram } from './DeescalationDiagram.jsx';
import styles from './architecture.module.css';

export default function ArchitecturePage({ data }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [highlightBlock, setHighlightBlock] = useState(null);
  const blockRefs = useRef({});

  const mpByKey = data.metaprompts.reduce((acc, m) => {
    acc[m.file.replace('.md', '')] = m;
    return acc;
  }, {});

  // ?block=N → scroll + highlight
  useEffect(() => {
    const wanted = searchParams.get('block');
    if (!wanted) return;
    const n = parseInt(wanted, 10);
    if (Number.isNaN(n)) return;
    const el = blockRefs.current[n];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setHighlightBlock(n);
    const t = setTimeout(() => setHighlightBlock(null), 2200);
    const next = new URLSearchParams(searchParams);
    next.delete('block');
    setSearchParams(next, { replace: true });
    return () => clearTimeout(t);
  }, [searchParams, setSearchParams]);

  const blockClass = (n) =>
    highlightBlock === n ? `${styles.block} ${styles.blockHighlight}` : styles.block;
  const setBlockRef = (n) => (el) => { blockRefs.current[n] = el; };

  return (
    <main className={styles.page}>
      <header className={styles.heroHeader}>
        <div className={styles.heroIcon}><Brain size={28} strokeWidth={1.5} /></div>
        <div>
          <h1 className={styles.heroTitle}>Architettura sistema</h1>
          <p className={styles.heroLede}>
            Will Sell non è un singolo cervello: è una squadra di agenti AI specializzati che si coordinano per produrre il coaching del venditore. Questa pagina racconta come funziona dentro — chi parla con chi, in quali momenti, e come il sistema impara sessione dopo sessione.
          </p>
        </div>
      </header>

      {/* Blocco 1 */}
      <section id="arch-block-1" ref={setBlockRef(1)} className={blockClass(1)}>
        <header className={styles.blockHeader}>
          <span className={styles.blockNumber}>1</span>
          <div>
            <h2 className={styles.blockTitle}>Le due facce dell'architettura</h2>
            <p className={styles.blockSubtitle}>Quello che il venditore percepisce — un coach che lo accompagna sempre e i buyer simulati con cui si allena — è retto da una macchina che separa nettamente i due ruoli: il coach non interpreta mai un buyer, i buyer non danno mai feedback metodologico.</p>
          </div>
        </header>
        <Rationale>
          Abbiamo separato il coach dai buyer perché un singolo modello che recita entrambi i ruoli rischia di confondere i piani: il venditore non capirebbe più se sta ricevendo un feedback metodologico o se sta ancora parlando con il cliente. Separare i ruoli rende l'esperienza pulita, protegge la qualità del coaching, e ci permette di evolvere indipendentemente la simulazione e il metodo di insegnamento.
        </Rationale>
        <OrchestratorPattern mpByKey={mpByKey} />
        <SequenceDiagram mpByKey={mpByKey} />
      </section>

      {/* Blocco 2 */}
      <section id="arch-block-2" ref={setBlockRef(2)} className={blockClass(2)}>
        <header className={styles.blockHeader}>
          <span className={styles.blockNumber}>2</span>
          <div>
            <h2 className={styles.blockTitle}>Evocazione e governance</h2>
            <p className={styles.blockSubtitle}>Chi può chiamare chi nel sistema. Il Coach è il punto di smistamento per le richieste in tempo reale; i controlli di compliance e il monitoraggio emotivo del venditore girano sempre in parallelo come sentinelle in linea.</p>
          </div>
        </header>
        <Rationale>
          Abbiamo fatto del Coach un punto di smistamento unico perché ogni azienda che usa Will Sell ha regole commerciali diverse: cosa si può promettere, quale sconto è massimo, cosa è vietato dire. Tenere quel filtro in un solo posto evita che un agente specialista violi inavvertitamente una policy. Compliance e welfare girano in parallelo, non in serie, per non rallentare l'esperienza in tempo reale.
        </Rationale>
        <EvocationDiagram mpByKey={mpByKey} />
      </section>

      {/* Blocco 3 */}
      <section id="arch-block-3" ref={setBlockRef(3)} className={blockClass(3)}>
        <header className={styles.blockHeader}>
          <span className={styles.blockNumber}>3</span>
          <div>
            <h2 className={styles.blockTitle}>State machine della sessione</h2>
            <p className={styles.blockSubtitle}>Le otto fasi attraversate dal venditore in una sessione di allenamento, dall'apertura dell'app al feedback finale. Per ogni fase, quali agenti girano.</p>
          </div>
        </header>
        <Rationale>
          Abbiamo strutturato la sessione in fasi esplicite perché il coaching cambia a seconda del momento: prima dell'allenamento serve un brief che orienti, durante serve presenza in tempo reale, dopo serve uno score onesto e un feedback che resti. Senza una macchina che tiene il filo, ogni agente improvviserebbe il proprio ingresso e il venditore vivrebbe un'esperienza disordinata. La state machine è il regista che dice "ora tocca a te" all'agente giusto.
        </Rationale>
        <StateMachineDiagram mpByKey={mpByKey} />
      </section>

      {/* Blocco 4 */}
      <section id="arch-block-4" ref={setBlockRef(4)} className={blockClass(4)}>
        <header className={styles.blockHeader}>
          <span className={styles.blockNumber}>4</span>
          <div>
            <h2 className={styles.blockTitle}>Le tre memorie</h2>
            <p className={styles.blockSubtitle}>Il sistema gestisce tre fonti distinte di conoscenza: i progressi del venditore (cosa ha fatto, dove migliora), il manuale del cliente che ha acquistato Will Sell (brand, offerta, regole commerciali), e il metodo Will Sell (Selling Circle, Customer Sales Excellence, Metodo A.C.T.).</p>
          </div>
        </header>
        <Rationale>
          Abbiamo tenuto le tre memorie separate perché obbediscono a regole di accesso diverse: i progressi del venditore sono dati personali (regolamento privacy), il manuale del cliente è proprietà di quell'azienda (mai mescolare con altre aziende clienti), il metodo Will Sell è il nostro IP didattico (cambia con il tempo, va versionato). Tenerle separate ci permette di aggiornare l'una senza toccare le altre, e di garantire che il manuale di un'azienda non finisca mai nella sessione di un'altra.
        </Rationale>
        <ThreeMemoriesDiagram mpByKey={mpByKey} />
        <KBEvocationCallout mpByKey={mpByKey} />
      </section>

      {/* Blocco 5 */}
      <section id="arch-block-5" ref={setBlockRef(5)} className={blockClass(5)}>
        <header className={styles.blockHeader}>
          <span className={styles.blockNumber}>5</span>
          <div>
            <h2 className={styles.blockTitle}>Welfare & de-escalation</h2>
            <p className={styles.blockSubtitle}>Una sentinella che ascolta sempre il tono emotivo del venditore mentre fa roleplay. Quattro livelli di intervento, fino a sospendere l'allenamento se il venditore mostra segnali di distress reale.</p>
          </div>
        </header>
        <Rationale>
          Abbiamo messo una sentinella sempre attiva perché il roleplay di vendita può essere emotivamente pesante: simulare obiezioni dure, gestire un cliente difficile, ricevere un feedback critico. Se non riconoscessimo i segnali di distress reale, rischieremmo di consegnare un'esperienza che ferisce invece di formare. Quattro livelli graduali ci permettono di intervenire in modo proporzionato — dal piccolo aggiustamento del tono al sospendere l'allenamento — invece di tutto-o-niente.
        </Rationale>
        <DeescalationDiagram mpByKey={mpByKey} />
      </section>
    </main>
  );
}
