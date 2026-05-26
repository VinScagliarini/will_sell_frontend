import { modules } from '../data/modules.js';
import Icon from './ui/Icon.jsx';

/**
 * Pannello UX — il "telecomando".
 * Due trattamenti molto distinti:
 * - LIVE: card hero, badge gradient WILLSELL, MuseoModerno display, glow
 * - OFF (todo/draft): card compatte, desaturate, dim — schermi in standby
 */
export default function RemoteControl({ onNavigate }) {
  const liveModules = collectByStatus('live');
  const totalModules = countAll();

  return (
    <div className="container remote">
      <header className="remote__hero">
        <div className="remote__eyebrow">Will Sell · Pannello UX · Powered by Logotel</div>
        <h1 className="remote__title">Mappa dei moduli da costruire</h1>
        <p className="remote__sub">
          Telecomando dell'esperienza utente. Solo i moduli accesi sono navigabili — gli altri sono schermi in standby, in attesa di essere progettati. Lo stato si aggiorna man mano che li mettiamo in produzione.
        </p>
        <div className="remote__legend">
          <span className="remote__legend-item">
            <span className="remote__legend-dot remote__legend-dot--live" />
            {liveModules.length} Live
          </span>
          <span className="remote__legend-item">
            <span className="remote__legend-dot remote__legend-dot--draft" />
            Bozza HTML legacy
          </span>
          <span className="remote__legend-item">
            <span className="remote__legend-dot remote__legend-dot--todo" />
            {totalModules - liveModules.length} Da progettare
          </span>
        </div>
      </header>

      {liveModules.length > 0 && (
        <section className="spotlight">
          <header className="spotlight__head">
            <span className="spotlight__indicator">
              <span className="spotlight__indicator-dot" />
              On Air
            </span>
            <span className="spotlight__title">Moduli prototipati e navigabili</span>
          </header>
          {liveModules.map(item => (
            <LiveCard key={item.id} item={item} onNavigate={onNavigate} />
          ))}
        </section>
      )}

      {Object.entries(modules).map(([key, area]) => {
        const offItems = area.items.filter(i => i.status !== 'live');
        if (offItems.length === 0) return null;
        return <Area key={key} area={area} items={offItems} />;
      })}
    </div>
  );
}

function LiveCard({ item, onNavigate }) {
  return (
    <article className="module-live" onClick={() => item.route && onNavigate(item.route)}>
      <div className="module-live__icon">
        <Icon name={item.icon} size={42} strokeWidth={1.5} />
      </div>
      <div className="module-live__body">
        <div className="module-live__code">{item.code} · Live</div>
        <h3 className="module-live__title">{item.title}</h3>
        <p className="module-live__desc">{item.desc}</p>
      </div>
      <button className="module-live__cta">
        Apri prototipo
        <Icon name="arrow-right" size={18} strokeWidth={2} />
      </button>
      <span className="module-live__powered">
        powered by <span>logotel</span>
      </span>
    </article>
  );
}

function Area({ area, items }) {
  return (
    <section className="remote__area">
      <header className="remote__area-head">
        <h2 className="remote__area-name">{area.label}</h2>
        <span className="remote__area-tagline">{area.tagline}</span>
        <span className="remote__area-count">{items.length} moduli</span>
      </header>
      <div className="module-grid">
        {items.map(item => (
          <OffCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function OffCard({ item }) {
  const statusLabel = { draft: 'Bozza HTML', todo: 'Da progettare' }[item.status];
  return (
    <div className={`module-off module-off--${item.status}`}>
      <div className="module-off__head">
        <div className="module-off__icon">
          <Icon name={item.icon} size={16} strokeWidth={1.75} />
        </div>
        <div>
          <div className="module-off__code">{item.code}</div>
          <div className="module-off__title">{item.title}</div>
        </div>
      </div>
      <div className="module-off__desc">{item.desc}</div>
      <span className="module-off__status">{statusLabel}</span>
    </div>
  );
}

function collectByStatus(status) {
  const out = [];
  for (const area of Object.values(modules)) {
    for (const item of area.items) if (item.status === status) out.push(item);
  }
  return out;
}

function countAll() {
  return Object.values(modules).reduce((sum, a) => sum + a.items.length, 0);
}
