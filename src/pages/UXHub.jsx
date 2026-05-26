import { ShoppingBag, Users, Settings, Palette } from 'lucide-react';
import { SectionBadge } from '../components/SectionBadge.jsx';
import styles from './ControlPanelHome.module.css';

const MACRO_CARDS = [
  {
    key: 'venditore',
    name: "Esperienza venditore",
    desc: "Homepage, allenamenti quotidiani (offerta/cliente/missioni), chat col coach, libreria scenari, dashboard, profilo, onboarding.",
    icon: ShoppingBag,
    status: 'partial',
  },
  {
    key: 'manager',
    name: "Esperienza sales manager",
    desc: "Console manager con team dashboard, approvazioni, alert. Lane manager del flusso UX × agenti.",
    icon: Users,
    status: 'placeholder',
  },
  {
    key: 'backend',
    name: "Back-end (admin)",
    desc: "Wizard di onboarding A1-A7 per inserire identità tenant, offerta, BSIP, guardrail, clienti, team. Lane admin/governance/background del flusso.",
    icon: Settings,
    status: 'live',
  },
  {
    key: 'design-system',
    name: "Design System",
    desc: "Token, componenti, pattern Will Sell — dark theme v2 con tutti gli elementi DS riusabili.",
    icon: Palette,
    status: 'partial',
  },
];

export default function UXHub({ onNavigate }) {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.greetingBrand}>UX & Esperienze</h1>
        <p className={styles.greetingTagline}>tutte le viste utente in un solo posto.</p>
        <p className={styles.lede}>
          Quattro macro-aree del prodotto Will Sell: l'esperienza del venditore,
          quella del sales manager, il back-end di amministrazione, e il
          design system condiviso.
        </p>
      </section>

      <span className={styles.sectionLabel}>Macro-aree</span>

      <div className={styles.sectionsGrid}>
        {MACRO_CARDS.map((m) => {
          const Icon = m.icon;
          return (
            <article
              key={m.key}
              className={styles.sectionCard}
              onClick={() => onNavigate(m.key)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onNavigate(m.key)}
            >
              <div className={styles.cardHeader}>
                <SectionBadge status={m.status} />
                <span className={styles.cardArrow} aria-hidden>→</span>
              </div>
              <Icon size={28} strokeWidth={1.6} className={styles.cardIcon} aria-hidden />
              <h3 className={styles.cardName}>{m.name}</h3>
              <p className={styles.cardDesc}>{m.desc}</p>
            </article>
          );
        })}
      </div>
    </main>
  );
}
