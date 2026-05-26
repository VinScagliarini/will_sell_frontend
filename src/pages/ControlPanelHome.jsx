import { SectionBadge } from '../components/SectionBadge.jsx';
import styles from './ControlPanelHome.module.css';

const SECTIONS = [
  { key: 'knowledge', name: 'Knowledge', desc: 'Knowledge Explorer — feature, gap, contrarian, readiness', status: 'live' },
  { key: 'agenti', name: 'Sistema Agentico', desc: '15 metaprompt · 3 cataloghi · 3 iterazioni design-foundry · audit live', status: 'live' },
  { key: 'ux', name: 'UX & Esperienze', desc: 'Coach, Funzionalità, Flusso, Design System, Manager, Admin, Coach impara — tutte le viste utente', status: 'partial' },
];

export default function ControlPanelHome({ onNavigate }) {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.greetingBrand}>Ciao Vincenzo,</h1>
        <p className={styles.greetingTagline}>il control panel di Will Sell.</p>
        <p className={styles.lede}>
          Da qui vedi tutto: knowledge, demo coaching app, flussi, design system,
          vista manager, onboarding admin, e come la knowledge si evolve dall'uso.
        </p>
      </section>

      <span className={styles.sectionLabel}>Aree del progetto</span>

      <div className={styles.sectionsGrid}>
        {SECTIONS.map((s) => (
          <article
            key={s.key}
            className={styles.sectionCard}
            onClick={() => onNavigate(s.key)}
            role="button"
            tabIndex={0}
          >
            <div className={styles.cardHeader}>
              <SectionBadge status={s.status} />
              <span className={styles.cardArrow} aria-hidden>→</span>
            </div>
            <h3 className={styles.cardName}>{s.name}</h3>
            <p className={styles.cardDesc}>{s.desc}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
