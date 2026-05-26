import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { PanelShell } from '../../components/PanelShell.jsx';
import { AGENTI_ITEMS } from './agenti-items.js';

import ArchitecturePage from './architecture/ArchitecturePage.jsx';
import RubricaPage from './RubricaPage.jsx';
import MetapromptDetail from './MetapromptDetail.jsx';
import CatalogDetail from './CatalogDetail.jsx';
import SkillsList from './SkillsList.jsx';
import SkillDetail from './SkillDetail.jsx';
import WillSellImparaPage from './WillSellImparaPage.jsx';

import styles from './agents.module.css';

function AgentsShell({ data }) {
  const navigate = useNavigate();
  const location = useLocation();
  const seg = location.pathname.split('/')[1] || 'architecture';
  const KEY_BY_SEG = {
    'architecture': 'architecture',
    'rubrica': 'rubrica',
    'metaprompts': 'rubrica',
    'will-sell-impara': 'will-sell-impara',
    'skills': 'rubrica',
  };
  const activeKey = KEY_BY_SEG[seg] || 'architecture';

  const [activeChildKey, setActiveChildKey] = useState(null);

  // Trova i possibili child keys della voce corrente
  const currentItem = AGENTI_ITEMS.find((i) => i.key === activeKey);
  const childKeys = (currentItem?.children || []).map((c) => c.key);

  // IntersectionObserver per active sub-item su scroll
  useEffect(() => {
    if (childKeys.length === 0) {
      setActiveChildKey(null);
      return;
    }
    const elements = childKeys.map((k) => document.getElementById(k)).filter(Boolean);
    if (elements.length === 0) {
      setActiveChildKey(null);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      // Prende l'entry più visibile (più alta intersection ratio)
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) {
        setActiveChildKey(visible[0].target.id);
      }
    }, { rootMargin: '-80px 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] });

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeKey, childKeys.join(',')]);

  const onSelect = (key) => {
    setActiveChildKey(null);
    if (key === 'architecture') navigate('/architecture');
    else if (key === 'rubrica') navigate('/rubrica');
    else if (key === 'will-sell-impara') navigate('/will-sell-impara');
  };

  const onSelectChild = (childKey) => {
    const el = document.getElementById(childKey);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveChildKey(childKey);
    }
  };

  return (
    <PanelShell
      macroLabel="Agenti"
      items={AGENTI_ITEMS}
      activeKey={activeKey}
      onSelect={onSelect}
      activeChildKey={activeChildKey}
      onSelectChild={onSelectChild}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/architecture" replace />} />
        <Route path="/architecture" element={<ArchitecturePage data={data} />} />
        <Route path="/rubrica" element={<RubricaPage data={data} />} />
        <Route path="/will-sell-impara" element={<WillSellImparaPage data={data} />} />
        <Route path="/coach-impara" element={<Navigate to="/will-sell-impara" replace />} />
        <Route path="/metaprompts" element={<Navigate to="/rubrica" replace />} />
        <Route path="/metaprompts/agents/:name" element={<MetapromptDetail data={data} />} />
        <Route path="/metaprompts/catalogs/:name" element={<CatalogDetail data={data} />} />
        <Route path="/rubrica/agents/:name" element={<MetapromptDetail data={data} />} />
        <Route path="/rubrica/catalogs/:name" element={<CatalogDetail data={data} />} />
        <Route path="/skills" element={<SkillsList data={data} />} />
        <Route path="/skills/:slug" element={<SkillDetail data={data} />} />
      </Routes>
    </PanelShell>
  );
}

export default function AgentsSection() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('/agent-registry.json').then(r => r.json()).then(setData)
      .catch(err => console.error('[AgentsSection] fetch agent-registry.json failed:', err));
  }, []);
  if (!data) return <div className={styles.loading}>Caricamento sistema agentico…</div>;
  return (
    <HashRouter>
      <AgentsShell data={data} />
    </HashRouter>
  );
}
