import Icon from './ui/Icon.jsx';

export default function TopBar({ route, onNavigate }) {
  return (
    <div className="topbar">
      <div className="topbar__logo">Will Sell <sup style={{fontSize:'0.55em',opacity:0.7}}>AI+</sup></div>
      <div className="topbar__breadcrumb">
        <a onClick={() => onNavigate('remote')}>Pannello UX</a>
        {route !== 'remote' && (
          <>
            <Icon name="arrow-right" size={12} strokeWidth={2} style={{ margin: '0 6px', opacity: 0.5, verticalAlign: 'middle' }} />
            <span>{routeLabel(route)}</span>
          </>
        )}
      </div>
      <button
        type="button"
        className={`topbar__ke-btn ${route === 'knowledge' ? 'is-active' : ''}`}
        onClick={() => onNavigate('knowledge')}
        aria-label="Apri Knowledge Explorer"
      >
        <Icon name="book-open" size={14} strokeWidth={1.75} />
        Knowledge Explorer
      </button>
      <div className="topbar__powered">powered by logotel</div>
    </div>
  );
}

function routeLabel(route) {
  const map = {
    onboarding: 'Onboarding Backend',
    knowledge: 'Knowledge Explorer',
  };
  return map[route] || route;
}
