import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutDashboard, EyeOff, ShieldCheck } from 'lucide-react';
import { DashboardMockup } from './DashboardMockup.jsx';
import { AnnotationPanel } from './AnnotationPanel.jsx';
import { Glossary } from '../shared/Glossary.jsx';
import styles from './manager-console.module.css';

export default function ManagerConsolePage({ data }) {
  const [activeZone, setActiveZone] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  // ?zone=X → apre il pannello e scrolla al mockup
  useEffect(() => {
    const wanted = searchParams.get('zone');
    if (!wanted) return;
    setActiveZone(wanted);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    const next = new URLSearchParams(searchParams);
    next.delete('zone');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const mpByKey = data.metaprompts.reduce((acc, m) => {
    acc[m.file.replace('.md', '')] = m;
    return acc;
  }, {});

  return (
    <main className={styles.page}>
      <header className={styles.heroHeader}>
        <div className={styles.heroIcon}><LayoutDashboard size={28} strokeWidth={1.5} /></div>
        <div>
          <h1 className={styles.heroTitle}>Manager Console — anatomia del cruscotto</h1>
          <p className={styles.heroLede}>
            Come Will Sell mostra il team al sales manager. Il cruscotto è un'aggregazione settimanale prodotta da quattro agenti che girano offline. <strong>Ogni zona ha un badge cliccabile</strong> che apre l'annotazione tecnica: quali agenti, in che sequenza, con che frequenza.
          </p>
        </div>
      </header>

      <p className={styles.tip}>
        <strong>Tip:</strong> click sui badge <span className={styles.tipBadge}>i</span> in ogni zona del mockup per aprire l'annotazione laterale.
      </p>

      <DashboardMockup onZoneClick={setActiveZone} activeZone={activeZone} />

      {activeZone && (
        <AnnotationPanel
          zoneKey={activeZone}
          mpByKey={mpByKey}
          onClose={() => setActiveZone(null)}
        />
      )}

      <footer className={styles.invisibleFooter}>
        <header className={styles.invisibleHead}>
          <EyeOff size={20} strokeWidth={1.6} />
          <div>
            <h3>Cosa NON vedi nel cruscotto</h3>
            <p>Due canali sono segregati per design: il manager non ha accesso, anche se i dati esistono.</p>
          </div>
        </header>
        <div className={styles.invisibleGrid}>
          <div className={styles.invisibleCard} data-tone="hr">
            <div className={styles.invisibleCardHead}>
              <ShieldCheck size={16} strokeWidth={1.8} />
              <h4><Glossary term="welfare-audit-log">welfare_audit_log</Glossary></h4>
            </div>
            <p>Accessibile <strong>solo a HR</strong>. Eventi L3 anonimizzati. Il manager vede solo <code>welfare_flagged_count</code> aggregato sul team — mai identità seller, mai testo del turno.</p>
          </div>
          <div className={styles.invisibleCard} data-tone="dpo">
            <div className={styles.invisibleCardHead}>
              <ShieldCheck size={16} strokeWidth={1.8} />
              <h4>audit_trail_id (Compliance Validator)</h4>
            </div>
            <p>Accessibile <strong>solo a DPO</strong>. Ogni payload AI ha un audit_trail_id univoco con violation_type + auto_remediated. Permette audit periodici senza esporre il flusso del seller.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
