import { useState, useEffect } from 'react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import KnowledgeNav from './KnowledgeNav.jsx';
import './styles.css';
import './ws-bridge.css';
import Dashboard from './pages/Dashboard.jsx';
import FeatureDetail from './pages/FeatureDetail.jsx';
import BooksPage from './pages/BooksPage.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import ApproccioPage from './pages/ApproccioPage.jsx';
import LogotelPage from './pages/LogotelPage.jsx';
import BusinessValidationPage from './pages/BusinessValidationPage.jsx';

export default function KnowledgeExplorer() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/knowledge-base.json')
      .then(r => r.json())
      .then(setData)
      .catch(err => console.error('[KE] fetch knowledge-base.json failed:', err));
  }, []);

  if (!data) {
    return (
      <div className="ke-loading" style={{ padding: 40, textAlign: 'center' }}>
        Caricamento knowledge base…
      </div>
    );
  }

  // Dynamic stats — override hardcoded values with actual counts from features
  const dynIterations = data.features.reduce((acc, f) => acc + (f.iterations?.length || 0), 0);
  const dynContrarian = data.features.reduce((acc, f) => acc + (f.contrarian_trail?.length || 0), 0);
  data.stats.iterations = dynIterations;
  data.stats.contrarian_rounds = dynContrarian;
  const dynCritical = data.features.reduce((acc, f) =>
    acc + (f.gaps || []).filter(g => g.status === 'da_coprire').length, 0);
  data.stats.critical_issues = dynCritical;

  return (
    <MemoryRouter>
      <div className="ke-app">
        <KnowledgeNav />
        <div className="ke-main">
          <Routes>
          <Route path="/" element={<Dashboard data={data} />} />
          <Route path="/feature/:id" element={<FeatureDetail data={data} />} />
          <Route path="/books" element={<BooksPage data={data} />} />
          <Route path="/progress" element={<ProgressPage data={data} />} />
          <Route path="/approach" element={<ApproccioPage data={data} />} />
          <Route path="/logotel" element={<LogotelPage data={data} />} />
          <Route path="/validation" element={<BusinessValidationPage data={data} />} />
          </Routes>
        </div>
      </div>
    </MemoryRouter>
  );
}
