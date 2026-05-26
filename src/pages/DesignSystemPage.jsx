import { useState } from 'react';
import { Button } from '../design-system/components/Button/Button.jsx';
import { Card } from '../design-system/components/Card/Card.jsx';
import { ChatBubble } from '../design-system/components/ChatBubble/ChatBubble.jsx';
import { Tabs } from '../design-system/components/Tabs/Tabs.jsx';
import { PillTag } from '../design-system/components/PillTag/PillTag.jsx';
import { GradientBlobCard } from '../design-system/components/GradientBlobCard/GradientBlobCard.jsx';
import { WillSellLogo } from '../design-system/components/WillSellLogo/WillSellLogo.jsx';
import { ProgressBar } from '../design-system/components/ProgressBar/ProgressBar.jsx';
import { SessionStartCard } from '../design-system/components/SessionStartCard/SessionStartCard.jsx';
import { ChatInput } from '../design-system/components/ChatInput/ChatInput.jsx';
import { CoachConfrontCard } from '../design-system/components/CoachConfrontCard/CoachConfrontCard.jsx';
import { FooterBrand } from '../design-system/components/FooterBrand/FooterBrand.jsx';
import { WSHeader } from '../design-system/components/WSHeader/WSHeader.jsx';
import { FilterPills } from '../design-system/components/FilterPills/FilterPills.jsx';
import { ResumeCard } from '../design-system/components/ResumeCard/ResumeCard.jsx';
import { ResumeCarousel } from '../design-system/components/ResumeCarousel/ResumeCarousel.jsx';
import { SectionBadge } from '../components/SectionBadge.jsx';
import styles from './DesignSystemPage.module.css';

const COLORS = [
  { name: 'brand', value: '#06CBD2', textDark: true },
  { name: 'brand-bright', value: '#0A9FA6', textDark: false },
  { name: 'brand-deep', value: '#037579', textDark: false },
  { name: 'slate-900 (bg)', value: '#152831', textDark: false },
  { name: 'slate-800', value: '#19323D', textDark: false },
  { name: 'slate-700', value: '#1C343F', textDark: false },
  { name: 'cat-cliente', value: '#F4ABA6', textDark: true },
  { name: 'cat-offerta', value: '#FDB84B', textDark: true },
  { name: 'cat-missione', value: '#968CFF', textDark: false },
  { name: 'warning', value: '#FDB84B', textDark: true },
  { name: 'danger', value: '#F2746F', textDark: false },
];

const TYPE_SCALE_DISPLAY = [
  { token: 'logo huge', size: '64px', sample: 'WILLSELL' },
  { token: 'display', size: '50px', sample: 'WILL SELL' },
  { token: 'h1', size: '28px', sample: 'Ciao Vincenzo' },
];

const TYPE_SCALE_BODY = [
  { token: 'h2', size: '22px', sample: 'Sezione importante' },
  { token: 'h3', size: '18px', sample: 'Sotto-sezione (semibold)' },
  { token: 'h4', size: '16px', sample: 'Card title' },
  { token: 'body', size: '14px', sample: 'Body — testo di lettura standard, Roboto regular' },
  { token: 'body-sm', size: '13px', sample: 'Body small — descrizioni card' },
  { token: 'caption', size: '12px', sample: 'Caption — meta info' },
];

const TAB_ITEMS = [
  { value: 'tokens', label: 'Tokens' },
  { value: 'components', label: 'Componenti' },
  { value: 'patterns', label: 'Pattern' },
];

const FILTER_TABS = [
  { value: 'all', label: 'Tutti' },
  { value: 'offerta', label: 'Offerta' },
  { value: 'cliente', label: 'Cliente' },
];

function FilterPillsDemo() {
  const [active, setActive] = useState('tutti');
  return (
    <FilterPills
      items={[
        { value: 'tutti', label: 'Tutti' },
        { value: 'cliente', label: 'Cliente' },
        { value: 'offerta', label: 'Offerta' },
        { value: 'missione', label: 'Missione' },
      ]}
      active={active}
      onSelect={setActive}
    />
  );
}

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState('tokens');
  const [filter, setFilter] = useState('all');

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Design System</h1>
        <SectionBadge status="partial" />
      </header>
      <p className={styles.lede}>
        Foundation Will Sell — rebuild dal Figma reale. Dark theme con accent teal,
        radial gradient pages, gradient blob cards, MuseoModerno display + Roboto body.
      </p>

      <div className={styles.tabRow}>
        <Tabs items={TAB_ITEMS} active={activeTab} onSelect={setActiveTab} />
      </div>

      {activeTab === 'tokens' && (
        <>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Color</h2>
            <div className={styles.swatchGrid}>
              {COLORS.map((c) => (
                <div
                  key={c.name}
                  className={styles.swatch}
                  style={{ background: c.value, color: c.textDark ? '#152831' : '#FFFFFF' }}
                >
                  <span className={styles.swatchName}>{c.name}</span>
                  <span className={styles.swatchValue}>{c.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Gradient page backgrounds</h2>
            <div className={[styles.gradientPreview, styles.gradHome].join(' ')}>
              <span>--ws-gradient-page-home</span>
              <span>radial #0A9FA6 → #152831</span>
            </div>
            <div className={[styles.gradientPreview, styles.gradChat].join(' ')}>
              <span>--ws-gradient-page-chat</span>
              <span>radial #06CBD2 → #152831</span>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Typography — Display (MuseoModerno)</h2>
            {TYPE_SCALE_DISPLAY.map((t) => (
              <div key={t.token} className={styles.typeSpecimen}>
                <div className={styles.typeSampleDisplay} style={{ fontSize: t.size }}>{t.sample}</div>
                <div className={styles.typeMeta}>{t.token} · {t.size}</div>
              </div>
            ))}
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Typography — Body (Roboto)</h2>
            {TYPE_SCALE_BODY.map((t) => (
              <div key={t.token} className={styles.typeSpecimen}>
                <div className={styles.typeSampleBody} style={{ fontSize: t.size }}>{t.sample}</div>
                <div className={styles.typeMeta}>{t.token} · {t.size}</div>
              </div>
            ))}
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Section badges (status completeness)</h2>
            <div className={styles.row}>
              <SectionBadge status="live" />
              <SectionBadge status="partial" />
              <SectionBadge status="mock" />
              <SectionBadge status="placeholder" />
            </div>
          </section>
        </>
      )}

      {activeTab === 'components' && (
        <>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>WillSellLogo</h2>
            <div className={styles.row}>
              <WillSellLogo size="sm" />
              <WillSellLogo size="md" />
              <WillSellLogo size="lg" />
              <WillSellLogo size="xl" tone="brand" />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Button</h2>
            <span className={styles.label}>Variants</span>
            <div className={styles.row}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
            <span className={styles.label}>Sizes</span>
            <div className={styles.row}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>PillTag (categoria)</h2>
            <div className={styles.row}>
              <PillTag category="cliente" />
              <PillTag category="offerta" />
              <PillTag category="missione" />
              <PillTag label="Custom" />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>ProgressBar</h2>
            <div style={{ maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <ProgressBar value={78} label="Punteggio generale:" />
              <ProgressBar value={42} label="Discovery" />
              <ProgressBar value={100} label="Closing" />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>SessionStartCard</h2>
            <div style={{ maxWidth: 420 }}>
              <SessionStartCard onClick={() => alert('Sessione')} />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>GradientBlobCard</h2>
            <div className={styles.cardsGrid}>
              <GradientBlobCard
                category="cliente"
                title="Coppia con due bambini"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                onClick={() => alert('Cliente')}
              />
              <GradientBlobCard
                category="offerta"
                title="Crociera mediterraneo Orientale"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                onClick={() => alert('Offerta')}
              />
              <GradientBlobCard
                category="missione"
                title="Titolo della fase"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                chips={['Crociera', 'Coppia', 'Obiezioni']}
                onClick={() => alert('Missione')}
              />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Card (surface)</h2>
            <div className={styles.cardsGrid}>
              <Card variant="default" title="Default" description="Card di base con bordo sottile" />
              <Card variant="elevated" title="Elevated" description="Card con shadow di elevazione" />
              <Card variant="interactive" title="Interactive" description="Card clickabile con hover" onClick={() => alert('Card clicked')} />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>ChatBubble</h2>
            <div className={styles.chatDemo}>
              <ChatBubble role="coach" text="Confrontati con il tuo coach" />
              <ChatBubble role="user" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
              <ChatBubble role="buyer" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit?" />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>ChatInput</h2>
            <div style={{ maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <ChatInput placeholder="Lorem ipsum" onSend={(v) => alert('Send: ' + v)} />
              <ChatInput placeholder="Con plus" showPlus onSend={(v) => alert('Send: ' + v)} onPlus={() => alert('Plus')} />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>CoachConfrontCard</h2>
            <div style={{ maxWidth: 420 }}>
              <CoachConfrontCard onSend={(v) => alert('Send: ' + v)} />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Tabs / Filter chips</h2>
            <Tabs items={FILTER_TABS} active={filter} onSelect={setFilter} />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>WSHeader</h2>
            <p className={styles.lede}>Header mobile: logo + avatar + kebab. Figma 196:3463.</p>
            <div style={{ background: '#152831', borderRadius: '8px', maxWidth: 375 }}>
              <WSHeader userName="Maria" />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>FilterPills</h2>
            <p className={styles.sectionCaption}>Filtri orizzontali per LIBRERIA. Figma 148:544.</p>
            <FilterPillsDemo />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>ResumeCard</h2>
            <p className={styles.sectionCaption}>Card scenario "Riprendi" con progress + ultima data. Figma 196:3524.</p>
            <div style={{ maxWidth: 320 }}>
              <ResumeCard
                category="offerta"
                title="Crociera giro per il mondo"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                lastPlayed="23/05/26"
                completionPct={60}
              />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>ResumeCarousel</h2>
            <p className={styles.sectionCaption}>Sezione "Riprendi i tuoi allenamenti" — header + carousel orizzontale. Figma 196:3524.</p>
            <ResumeCarousel
              title="Riprendi i tuoi allenamenti"
              sessions={[
                { id: '1', category: 'offerta', title: 'Crociera giro per il mondo', description: 'Lorem ipsum…', lastPlayed: '23/05/26', completionPct: 60 },
                { id: '2', category: 'offerta', title: 'Mini Crociere', description: 'Lorem ipsum…', lastPlayed: '21/05/26', completionPct: 35 },
                { id: '3', category: 'cliente', title: 'Coppia con due bambini', description: 'Lorem ipsum…', lastPlayed: '18/05/26', completionPct: 85 },
              ]}
            />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>FooterBrand</h2>
            <FooterBrand />
          </section>
        </>
      )}

      {activeTab === 'patterns' && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Pattern in arrivo</h2>
          <p className={styles.lede}>
            Mobile-first session pattern, chat pattern, card grid responsive,
            wizard pattern, learning loop card — in costruzione (Plan 2 rebuild).
          </p>
        </section>
      )}
    </main>
  );
}
