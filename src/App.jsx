import { useState, useEffect, lazy, Suspense } from 'react';
import { TopNav } from './components/TopNav.jsx';

const ControlPanelHome = lazy(() => import('./pages/ControlPanelHome.jsx'));
const KnowledgeExplorer = lazy(() => import('./pages/knowledge-explorer/KnowledgeExplorer.jsx'));
const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage.jsx'));
const AgentsSection = lazy(() => import('./pages/agents/AgentsSection.jsx'));
const UXHub = lazy(() => import('./pages/UXHub.jsx'));
const VenditoreUXPage = lazy(() => import('./pages/ux/VenditoreUXPage.jsx'));
const ManagerUXPage = lazy(() => import('./pages/ux/ManagerUXPage.jsx'));
const BackendUXPage = lazy(() => import('./pages/ux/BackendUXPage.jsx'));

function PageFallback() {
  return <div style={{ padding: 'var(--ws-space-6)', color: 'var(--ws-color-text-muted)' }}>Caricamento…</div>;
}

// Routes "native" Will Sell che applicano il dark theme.
const WS_NATIVE_ROUTES = new Set([
  'home', 'ux', 'agenti', 'knowledge',
]);

// Routing del pannello: route primario + subroute opzionale.
const PATH_TO_LOCATION = {
  '/': { route: 'home', subroute: null },
  '/knowledge': { route: 'knowledge', subroute: null },
  '/agenti': { route: 'agenti', subroute: null },
  '/ux': { route: 'ux', subroute: null },
  '/ux/venditore': { route: 'ux', subroute: 'venditore' },
  '/ux/manager': { route: 'ux', subroute: 'manager' },
  '/ux/backend': { route: 'ux', subroute: 'backend' },
  '/ux/design-system': { route: 'ux', subroute: 'design-system' },
};

function locationToPath(route, subroute) {
  for (const [path, loc] of Object.entries(PATH_TO_LOCATION)) {
    if (loc.route === route && loc.subroute === subroute) return path;
  }
  return '/';
}

function readLocationFromUrl() {
  if (typeof window === 'undefined') return { route: 'home', subroute: null };
  return PATH_TO_LOCATION[window.location.pathname] || { route: 'home', subroute: null };
}

export default function App() {
  const [{ route, subroute }, setLocation] = useState(readLocationFromUrl);

  const handleNavigate = (newRoute, newSubroute = null) => {
    setLocation({ route: newRoute, subroute: newSubroute });
    const targetPath = locationToPath(newRoute, newSubroute);
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      const hash = (newRoute === route && newSubroute === subroute) ? window.location.hash : '';
      window.history.pushState({ route: newRoute, subroute: newSubroute }, '', targetPath + hash);
    }
  };

  useEffect(() => {
    const onPop = () => setLocation(readLocationFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (WS_NATIVE_ROUTES.has(route)) {
      document.body.classList.add('ws-app');
    } else {
      document.body.classList.remove('ws-app');
    }
  }, [route]);

  return (
    <>
      <TopNav route={route} onNavigate={(r) => handleNavigate(r, null)} />
      <Suspense fallback={<PageFallback />}>
        {route === 'home' && <ControlPanelHome onNavigate={(r) => handleNavigate(r, null)} />}
        {route === 'knowledge' && <KnowledgeExplorer />}
        {route === 'agenti' && <AgentsSection />}
        {route === 'ux' && subroute === null && (
          <UXHub onNavigate={(sub) => handleNavigate('ux', sub)} />
        )}
        {route === 'ux' && subroute === 'venditore' && <VenditoreUXPage />}
        {route === 'ux' && subroute === 'manager' && <ManagerUXPage />}
        {route === 'ux' && subroute === 'backend' && <BackendUXPage />}
        {route === 'ux' && subroute === 'design-system' && <DesignSystemPage />}
      </Suspense>
    </>
  );
}
